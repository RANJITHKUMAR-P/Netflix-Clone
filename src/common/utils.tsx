type Dimension = "width" | "original";

export function createImageURL(path: string, width: number, type: Dimension): string {
    if (!path) return "/placeholder-poster.jpg";
    if (path.startsWith('http')) {
        return path;
    }
    return type === "width" 
        ? `${import.meta.env.VITE_BASE_IMAGE_URI}/w${width}${path}`
        : `${import.meta.env.VITE_BASE_IMAGE_URI}/original${path}`;
}

export function formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}