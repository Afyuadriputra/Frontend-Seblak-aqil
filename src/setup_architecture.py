import os
from pathlib import Path

def create_structure():
    # Tentukan root direktori (src)
    # Jika script dijalankan di folder 'frontend', maka targetnya adalah 'src'
    base_path = Path("src")

    # Daftar folder yang akan dibuat
    folders = [
        "components/ui",
        "components/layout",
        "features/menu/components",
        "features/cart/components",
        "features/checkout/components",
        "features/order/components",
        "lib",
        "pages",
        "assets"
    ]

    # Daftar file yang akan dibuat (beserta path-nya)
    files = [
        "features/menu/api.ts",
        "features/cart/store.ts",
        "features/checkout/api.ts",
        "features/order/api.ts",
        "lib/apiClient.ts",
        "lib/utils.ts",
        "pages/Home.tsx",
        "pages/Checkout.tsx",
        "pages/Success.tsx",
        "pages/LacakPesanan.tsx",
        "pages/UploadBukti.tsx",
        "App.tsx",
        "main.tsx",
        "App.css",
        "index.css"
    ]

    print(f"🚀 Memulai sinkronisasi arsitektur di: {base_path.absolute()}")
    print("-" * 50)

    # 1. Buat Folders
    for folder in folders:
        folder_path = base_path / folder
        if not folder_path.exists():
            folder_path.mkdir(parents=True, exist_ok=True)
            print(f"✅ Folder dibuat: {folder}")
        else:
            print(f"⏩ Folder sudah ada (skip): {folder}")

    # 2. Buat Files
    for file in files:
        target_path = base_path / file
        
        # Pastikan folder induk file tersebut sudah ada
        target_path.parent.mkdir(parents=True, exist_ok=True)

        if not target_path.exists():
            with open(target_path, "w", encoding="utf-8") as f:
                # Memberikan template dasar untuk file .tsx agar tidak kosong
                if file.endswith(".tsx"):
                    component_name = target_path.stem
                    f.write(f"const {component_name} = () => {{\n  return (\n    <div>{component_name} Page</div>\n  );\n}};\n\nexport default {component_name};")
                else:
                    f.write("// Auto-generated file")
            print(f"✅ File dibuat: {file}")
        else:
            print(f"⏩ File sudah ada (skip): {file}")

    print("-" * 50)
    print("🎉 Arsitektur berhasil diperbarui!")

if __name__ == "__main__":
    create_structure()
