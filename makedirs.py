#!/usr/bin/env python3
import os
import sys

# Create the directories
try:
    os.makedirs(r"c:\Users\devin\Documents\DEV\fakemessage\client\src\types", exist_ok=True)
    os.makedirs(r"c:\Users\devin\Documents\DEV\fakemessage\client\src\components\simulator", exist_ok=True)
    print("SUCCESS: Directories created")
except Exception as e:
    print(f"ERROR: {e}")
    sys.exit(1)
