import os
import subprocess

# Try using os.makedirs directly
try:
    os.makedirs(r"c:\Users\devin\Documents\DEV\fakemessage\client\src\types", exist_ok=True)
    print("✓ Created: c:\\Users\\devin\\Documents\\DEV\\fakemessage\\client\\src\\types")
except Exception as e:
    print(f"✗ Error: {e}")

try:
    os.makedirs(r"c:\Users\devin\Documents\DEV\fakemessage\client\src\components\simulator", exist_ok=True)
    print("✓ Created: c:\\Users\\devin\\Documents\\DEV\\fakemessage\\client\\src\\components\\simulator")
except Exception as e:
    print(f"✗ Error: {e}")

# Verify they exist
import os.path
if os.path.isdir(r"c:\Users\devin\Documents\DEV\fakemessage\client\src\types"):
    print("✓ Verified: types directory exists")
if os.path.isdir(r"c:\Users\devin\Documents\DEV\fakemessage\client\src\components\simulator"):
    print("✓ Verified: simulator directory exists")
