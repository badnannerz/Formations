from pathlib import Path
import plistlib,re
p=Path('ios/App/App/Info.plist')
with p.open('rb') as f: info=plistlib.load(f)
info['CFBundleDisplayName']='Formations'
info['UIStatusBarHidden']=True
info['UIViewControllerBasedStatusBarAppearance']=False
with p.open('wb') as f: plistlib.dump(info,f)
p=Path('ios/App/App.xcodeproj/project.pbxproj')
s=p.read_text()
s,n=re.subn(r'MARKETING_VERSION\s*=\s*[^;]+;', 'MARKETING_VERSION = 0.9.0;',s);assert n>=1
s,n=re.subn(r'CURRENT_PROJECT_VERSION\s*=\s*[^;]+;', 'CURRENT_PROJECT_VERSION = 10;',s);assert n>=1
p.write_text(s)
# Required reason for app-local UserDefaults use. Capacitor Filesystem supplies
# its own required-reason declaration; verify SDK manifests before submission.
privacy={'NSPrivacyTracking':False,'NSPrivacyTrackingDomains':[],'NSPrivacyCollectedDataTypes':[],
'NSPrivacyAccessedAPITypes':[{'NSPrivacyAccessedAPIType':'NSPrivacyAccessedAPICategoryUserDefaults','NSPrivacyAccessedAPITypeReasons':['CA92.1']}]}
with Path('ios/App/App/PrivacyInfo.xcprivacy').open('wb') as f:plistlib.dump(privacy,f)
print('Configured iOS version and status-bar preference; privacy manifest staged.')
