"""Build short tuned arpeggios from Formations' existing music, without editing it."""
from pathlib import Path
import hashlib,json,math,subprocess,sys,wave
import numpy as np
web=Path(sys.argv[1]); rate=22050
out=web/'sfx'/'recruit';out.mkdir(parents=True,exist_ok=True)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def sample(name,role):
    p=web/name;before=sha(p)
    a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-t','65','-ac','1','-ar',str(rate),'-f','f32le','-']),dtype='<f4').astype(float)
    n=8192;freq=np.fft.rfftfreq(n,1/rate);window=np.hanning(n)
    band=np.where((freq>=150)&(freq<=850))[0];best=None
    for start in range(rate//2,len(a)-n,rate//5):
        chunk=a[start:start+n];spec=np.fft.rfft(chunk*window);mag=np.abs(spec)
        k=band[np.argmax(mag[band])]
        y=np.log(np.maximum(mag[k-1:k+2],1e-9));den=y[0]-2*y[1]+y[2]
        shift=np.clip(.5*(y[0]-y[2])/den,-.5,.5) if abs(den)>1e-8 else 0
        hz=(k+shift)*rate/n
        mask=np.zeros_like(freq)
        for harm in range(1,9):
            width=max(7,hz*harm*.012)
            mask=np.maximum(mask,np.exp(-.5*((freq-hz*harm)/width)**2)*(1 if role=='off' else 1/harm**.6))
        mask[freq>6000]=0
        energy=np.sum(mag**2)
        score=np.sum((mag*mask)**2)/max(energy,1e-12)*mag[k]/max(np.sqrt(energy),1e-8)*min(1,np.sqrt(np.mean(chunk**2))/.035)
        if best is None or score>best[0]:best=(score,start,hz,spec,mask)
    assert best and best[0]>.015,(name,best[0] if best else None)
    score,start,hz,spec,mask=best
    x=np.fft.irfft(spec*mask,n);x=x/max(np.max(np.abs(x)),1e-9)
    midi=round(69+12*math.log2(hz/440));root=440*2**((midi-69)/12)
    assert sha(p)==before
    return x,hz,root,{'source':name,'sha256':before,'offset_s':round(start/rate,4),'detected_hz':round(hz,3),'tonality_score':round(score,5),'root_midi':midi}
def render(x,hz,root,c,role):
    off=role=='off';step=(.067-.0015*c if off else .124-.002*c)
    intervals=[0,7,12,7] if off else [0,-5,-12,-5]
    if c>=6:intervals.append(12 if off else 0)
    if c>=9:intervals.append(19 if off else -12)
    dry=np.zeros(round(rate*3.2))
    for i,s in enumerate(intervals):
        pitch=root*2**((s+([0,0,7][(c-1)//4]))/12)/hz
        length=min(.23 if off else .34,(len(x)-2)/(rate*pitch))
        n=max(32,int(length*rate));t=np.arange(n)/rate
        note=np.interp(np.arange(n)*pitch,np.arange(len(x)),x)
        env=np.minimum(1,t/.009)*np.exp(-t/(.11 if off else .17))*np.minimum(1,(length-t)/.035)
        start=round(i*step*rate);dry[start:start+n]+=note*np.maximum(0,env)*(.75**i)
    stereo=np.stack([dry,dry],axis=1)*.72
    # Alternating stereo echoes darken and decay progressively.
    wet=dry.copy()
    for i in range(1,9):
        delay=round(rate*(.137 if off else .213)*i)
        wet=(wet+np.roll(wet,1)+np.roll(wet,2))/3;wet[:2]=0
        stereo[delay:]+=wet[:-delay,None]*(.60**i)*np.array([1,.48] if i%2 else [.48,1])
    for i,ms in enumerate([29,47,71,97,131,173,239,307,389,463]):
        d=round(rate*ms/1000);stereo[d:]+=dry[:-d,None]*(.19*.84**i)*np.array([1,.63] if i%2 else [.63,1])
    tail=round(rate*.42);stereo[-tail:]*=np.linspace(1,0,tail)[:,None]
    stereo*=.48/max(np.max(np.abs(stereo)),1e-8)
    pcm=np.round(stereo*32767).astype('<i2')
    return pcm,step,len(intervals)
manifest={}
for role,name in [('off','confluence-valley-hq.mp3'),('def','ironroot-mountains-hq.mp3')]:
    x,hz,root,meta=sample(name,role);manifest[role]=meta
    for c in range(1,11):
        pcm,step,notes=render(x,hz,root,c,role);p=out/f'{role}-{c}.wav'
        with wave.open(str(p),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(rate);w.writeframes(pcm.tobytes())
        assert 1000<np.max(np.abs(pcm))<16000
        assert np.max(np.abs(pcm[-1]))==0 and p.stat().st_size<290000
        manifest[f'{role}-{c}']={'sha256':sha(p),'step_s':step,'notes':notes}
assert len({v['sha256'] for k,v in manifest.items() if '-' in k})==20
(out/'sources.json').write_text(json.dumps(manifest,indent=2,sort_keys=True)+'\n')
print('20 soundtrack-sampled stereo arpeggios generated; original hashes, peak headroom, unique cues and fade tails verified')

# A related family of crafting and reward motifs from the same sampled timbres.
reward=web/'sfx'/'reward';reward.mkdir(parents=True,exist_ok=True)
sources={r:sample(n,r) for r,n in [('off','confluence-valley-hq.mp3'),('def','ironroot-mountains-hq.mp3')]}
# source, semitone motif, spacing, echo spacing, decay, length
patterns={
 'select-merge':('def',[0,7],.050,.13,.38,1.15),
 'select-add':('off',[0,5],.045,.12,.38,1.15),
 'select-trim':('off',[7,0],.045,.12,.38,1.15),
 'select-split':('def',[0,12],.065,.15,.38,1.15),
 'merge':('def',[0,7,12,12],.078,.16,.55,2.3),
 'add':('off',[0,5,7,12],.060,.137,.58,2.3),
 'trim':('off',[12,7,5,0],.050,.13,.49,2.1),
 'split':('def',[0,12,-5,7],.084,.19,.57,2.5),
 'gold':('off',[0,4,7,12,19],.085,.17,.62,3.0),
 'platinum':('off',[0,7,12,16,19,24],.088,.19,.64,3.2),
 'formation':('def',[0,7,12,16,12],.075,.18,.59,2.7),
 'architect':('def',[0,5,12,17],.095,.20,.61,2.8),
 'victory':('off',[0,4,7,12,16,19,24],.10,.19,.63,3.2)
}
rmeta={}
for name,(role,ints,step,echo,decay,duration) in patterns.items():
    x,hz,root,meta=sources[role]
    dry=np.zeros((round(rate*duration),2))
    for i,k in enumerate(ints):
        pitch=root*2**(k/12)/hz
        length=min(.20 if name.startswith('select-') else .30,(len(x)-2)/(rate*pitch))
        n=max(32,int(length*rate));t=np.arange(n)/rate
        y=np.interp(np.arange(n)*pitch,np.arange(len(x)),x)
        env=np.minimum(1,t/.009)*np.exp(-t/.13)*np.clip((length-t)/.045,0,1)
        gain=.85**i
        pan=np.array([1,.47] if i%2==0 else [.47,1]) if name=='split' else np.array([1,1])
        start=round(i*step*rate);dry[start:start+n]+=y[:,None]*env[:,None]*gain*pan
    mix=dry*.75;wet=dry.copy()
    for i in range(1,9):
        d=round(rate*echo*i)
        if d>=len(dry):break
        wet=(wet+np.roll(wet,1,axis=0)+np.roll(wet,2,axis=0))/3;wet[:2]=0
        mix[d:]+=wet[:-d,::-1]*(decay**i)*np.array([1,.7] if i%2 else [.7,1])
    for i,ms in enumerate([31,53,79,113,173,241,317]):
        d=round(rate*ms/1000);mix[d:]+=dry[:-d,::-1]*(.14*.8**i)
    n=round(rate*.28);mix[-n:]*=np.linspace(1,0,n)[:,None]
    mix*= (.32 if name.startswith('select-') else .48)/max(np.max(np.abs(mix)),1e-8)
    pcm=np.round(mix*32767).astype('<i2');p=reward/(name+'.wav')
    with wave.open(str(p),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(rate);w.writeframes(pcm.tobytes())
    assert 1000<np.max(np.abs(pcm))<16000 and np.max(np.abs(pcm[-1]))==0
    rmeta[name]={'source':meta['source'],'source_sha256':meta['sha256'],'offset_s':meta['offset_s'],'sha256':sha(p),'notes':ints,'duration_s':duration}
assert len({x['sha256'] for x in rmeta.values()})==len(patterns)
(reward/'sources.json').write_text(json.dumps(rmeta,indent=2,sort_keys=True)+'\n')
print('13 crafting and reward soundtrack cues generated; unique, unclipped, fading stereo assets verified')
