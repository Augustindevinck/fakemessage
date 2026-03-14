import subprocess
result = subprocess.run([r"c:\Users\devin\Documents\DEV\fakemessage\create_dirs.bat"], shell=True, capture_output=True, text=True)
print(result.stdout)
print(result.stderr)
