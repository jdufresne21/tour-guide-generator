#!/usr/bin/env python3
"""
Setup script for the Tour Guide Generator
This script helps set up the environment and dependencies.
"""

import os
import subprocess
import sys

def install_requirements():
    """Install required packages"""
    print("Installing required packages...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Dependencies installed successfully!")
    except subprocess.CalledProcessError as e:
        print(f"❌ Error installing dependencies: {e}")
        return False
    return True

def setup_env_file():
    """Set up environment file"""
    if not os.path.exists('.env'):
        print("Setting up environment file...")
        try:
            with open('env_example.txt', 'r') as example:
                content = example.read()
            
            with open('.env', 'w') as env_file:
                env_file.write(content)
            
            print("✅ Created .env file from template")
            print("⚠️  Please edit .env file and add your OpenAI API key!")
            return True
        except FileNotFoundError:
            print("❌ env_example.txt not found")
            return False
    else:
        print("✅ .env file already exists")
        return True

def main():
    print("🌍 Tour Guide Generator Setup")
    print("=" * 40)
    
    # Install dependencies
    if not install_requirements():
        print("Setup failed. Please install dependencies manually.")
        return
    
    # Setup environment file
    if not setup_env_file():
        print("Setup failed. Please create .env file manually.")
        return
    
    print("\n🎉 Setup complete!")
    print("\nNext steps:")
    print("1. Edit .env file and add your OpenAI API key")
    print("2. Run: python app.py")
    print("3. Open http://localhost:5000 in your browser")

if __name__ == "__main__":
    main()
