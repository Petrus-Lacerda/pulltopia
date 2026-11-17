type AssetParams = {
    type: "icon" | "image",
    page: string;
    section?: string
    name: string
}

// Asset loaders
const allImages = import.meta.glob<string>('../assets/images/**/*.{png,jpg,jpeg,svg,webp}', { eager: true, query: "?url", import: "default" })
const allIcons = import.meta.glob<string>('../assets/icons/**/*.{png,jpg,jpeg,svg,webp}', { eager: true, query: "?url", import: "default" })

export const getAssets = ({ type, page, section, name }: AssetParams): string | null => {
    const assets = type === "icon" ? allIcons : allImages
    const folder = type === "icon" ? "icons" : "images"

    const prefix: string = section ?
        `../assets/${folder}/${page}/${section}/${name}`
        : `../assets/${folder}/${page}/${name}`
    const match = Object.entries(assets).find(([path]) => path.startsWith(`${prefix}.`))
    return match ? match[1] : null
}
