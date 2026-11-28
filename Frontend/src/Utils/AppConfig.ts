class AppConfig {
    public readonly baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/$/, "") + "/api";
    public readonly wardrobeUrl = this.baseUrl + "/wardrobe";
    public readonly stylistUrl = this.baseUrl + "/stylist";
}

export const appConfig = new AppConfig();