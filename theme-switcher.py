import os
import re

components_dir = r"d:\personal\Frontend\care-well-hospital\components"
ui_dir = r"d:\personal\Frontend\care-well-hospital\components\ui"
app_dir = r"d:\personal\Frontend\care-well-hospital\app"

replacements = {
    r"blue-950": "red-950",
    r"blue-900": "red-900",
    r"blue-800": "red-800",
    r"blue-700": "red-700",
    r"blue-600": "red-600",
    r"blue-200": "red-200",
    r"blue-100": "red-100",
    r"blue-50": "red-50",
    r"teal-700": "red-700",
    r"teal-600": "red-600",
    r"teal-500": "red-500",
    r"teal-400": "red-400",
    r"teal-300": "red-300",
    r"teal-200": "red-200",
    r"teal-100": "red-100",
    r"teal-50": "red-50",
}

def process_directory(directory):
    for root, _, files in os.walk(directory):
        for file in files:
            if file.endswith(".tsx"):
                filepath = os.path.join(root, file)
                with open(filepath, "r", encoding="utf-8") as f:
                    content = f.read()
                
                new_content = content
                for old, new in replacements.items():
                    new_content = new_content.replace(old, new)
                
                if new_content != content:
                    with open(filepath, "w", encoding="utf-8") as f:
                        f.write(new_content)
                    print(f"Updated {filepath}")

process_directory(components_dir)
process_directory(app_dir)
