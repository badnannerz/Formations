from pathlib import Path
import re,struct,zlib
p=Path('android/app/build.gradle');s=p.read_text()
s,n=re.subn(r'\bversionCode\s*=?\s*\d+', 'versionCode 123',s);assert n==1
s,n=re.subn(r'\bversionName\s*=?\s*["\x27][^"\x27]+["\x27]', 'versionName "0.15.109"',s);assert n==1
p.write_text(s)
p=Path('android/app/src/main/AndroidManifest.xml');s=p.read_text()
for attr in ['icon','roundIcon']:
 s,n=re.subn(r'android:'+attr+r'="[^"]+"','android:'+attr+'="@drawable/formations_icon"',s);assert n==1
# Disable Android cloud backup for this initial test build; explicit export remains available.
s=s.replace('android:allowBackup="true"','android:allowBackup="false"')
p.write_text(s)
res=Path('android/app/src/main/res');(res/'drawable').mkdir(exist_ok=True)
(res/'drawable/formations_icon.xml').write_text('''<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
<path android:fillColor="#030908" android:pathData="M0,0 L108,0 L108,108 L0,108 Z"/>
<path android:strokeColor="#8CBF96" android:strokeWidth="3" android:strokeLineCap="round" android:pathData="M54,89 L54,39 M54,57 L31,35 M54,57 L77,35 M54,72 L27,58 M54,72 L81,58 M54,85 L38,96 M54,85 L70,96"/>
<path android:fillColor="#DFBD69" android:pathData="M54,12 L65,32 L43,32 Z"/>
<path android:fillColor="#B75A61" android:pathData="M20,31 A8,8 0,1 0,36 31 A8,8 0,1 0,20 31"/>
<path android:fillColor="#648DC4" android:pathData="M77,22 L86,31 L77,40 L68,31 Z"/>
<path android:fillColor="#86A95D" android:pathData="M20,48 L31,55 L27,68 L13,68 L9,55 Z"/>
<path android:fillColor="#9F7AB5" android:pathData="M87,47 A10,10 0,1 0,107 47 A10,10 0,1 0,87 47"/>
</vector>''')
def chunk(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',64,64,8,2,0,0,0))+chunk(b'IDAT',zlib.compress((b'\x00'+bytes([3,9,8])*64)*64))+chunk(b'IEND',b'')
for p in res.rglob('splash.png'):p.write_bytes(png)
print('Version, provisional launcher icon and black splash configured.')

# Replace the generated activity with the native immersive activity.
activity=Path('android/app/src/main/java/com/badnannerz/formations/MainActivity.java')
assert activity.is_file(),activity
activity.write_text(Path('MainActivity.java').read_text())
print('Immersive activity configured.')
