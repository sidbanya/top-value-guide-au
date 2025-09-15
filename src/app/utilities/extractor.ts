// Type definitions
interface ProductImage {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
}

interface ProductDetail {
    type: string;
    value: string;
}

interface ProductVariation {
    name: string;
    price?: number;
    availability?: string;
    [key: string]: any;
}

interface ProductRatingObject {
    [key: string]: number;
}

interface PriceBreakdown {
    [key: string]: number;
}

interface RawProductData {
    title?: string;
    brand?: string;
    asin?: string;
    model_number?: string;
    productId?: string;
    images?: ProductImage[];
    rating?: number;
    reviews_count?: number;
    product_rating_object?: ProductRatingObject;
    variations?: ProductVariation[];
    product_details?: ProductDetail[];
    features?: string[];
    bs_rank?: number;
    bs_category?: string;
    bought_past_month?: number;
    final_price_high?: number;
    prices_breakdown?: PriceBreakdown;
    availability?: string;
    categories?: string[];
    author?: string;
    [key: string]: any;
}

interface NumericMatch {
    value: number;
    unit: string;
    context: string;
}

interface NumericFields {
    capacity?: NumericMatch[];
    dimensions?: NumericMatch[];
    weight?: NumericMatch[];
    power?: NumericMatch[];
    temperature?: NumericMatch[];
    price?: NumericMatch[];
    rating?: NumericMatch[];
}

interface ProductSchema {
    hasImages: boolean;
    hasReviews: boolean;
    hasVariations: boolean;
    hasProductDetails: boolean;
    hasFeatures: boolean;
    hasRanking: boolean;
    hasPricing: boolean;
    hasAvailability: boolean;
    detailFields: string[];
    numericFields: NumericFields;
    identifiers: ProductIdentifiers;
    confidence?: string;
}

interface ProductIdentifiers {
    asin?: string;
    model?: string;
    brand?: string;
    sku?: string;
    category: string;
}

interface BasicFeatures {
    title?: string;
    brand?: string;
    images: ProductImage[];
    availability?: string;
}

interface SocialProof {
    rating?: number;
    reviewCount?: number;
    reviewBreakdown?: ProductRatingObject;
}

interface MarketData {
    rank?: number;
    category_rank?: string;
    monthly_sales?: number;
}

interface UniversalFeatures {
    basic: BasicFeatures;
    social_proof: SocialProof | null;
    market_data: MarketData | null;
}

interface ExtractedFeatures extends UniversalFeatures {
    category: string;
    confidence: string;
    [key: string]: any;
}


interface CategoryIndicators {
    [key: string]: string[];
}

interface CategoryScores {
    [key: string]: number;
}

// Abstract base class for extractors
abstract class BaseExtractor {
    abstract extractFeatures(data: RawProductData, schema: ProductSchema): Record<string, any>;
}

class AdaptiveProductIntelligence {
    private rawData: RawProductData;
    private category: string;
    private schema: ProductSchema;
    private extractors: BaseExtractor;

    constructor(productData: RawProductData) {
        this.rawData = productData;
        this.category = this.detectCategory();
        this.schema = this.analyzeDataStructure();
        this.extractors = this.loadCategoryExtractors();
    }

    // 1. DYNAMIC CATEGORY DETECTION
    private detectCategory(): string {
        const indicators: CategoryIndicators = {
            'electronics': ['voltage', 'wattage', 'battery', 'screen', 'processor'],
            'appliances': ['capacity', 'energy', 'dimensions', 'noise', 'cooling'],
            'clothing': ['size', 'material', 'color', 'fabric', 'fit'],
            'books': ['pages', 'publisher', 'isbn', 'author', 'edition'],
            'beauty': ['ingredients', 'skin type', 'fragrance', 'volume', 'spf'],
            'sports': ['weight', 'material', 'size', 'durability', 'grip'],
            'automotive': ['horsepower', 'mpg', 'engine', 'transmission', 'year'],
            'home_garden': ['dimensions', 'material', 'weather resistant', 'assembly']
        };

        const productText = JSON.stringify(this.rawData).toLowerCase();
        const scores: CategoryScores = {};

        Object.keys(indicators).forEach(category => {
            scores[category] = indicators[category].reduce((score, keyword) => {
                return score + (productText.includes(keyword) ? 1 : 0);
            }, 0);
        });

        return Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    }

    // 2. DYNAMIC SCHEMA ANALYSIS
    private analyzeDataStructure(): ProductSchema {
        const schema: ProductSchema = {
            hasImages: Array.isArray(this.rawData.images) && this.rawData.images.length > 0,
            hasReviews: (this.rawData.reviews_count || 0) > 0,
            hasVariations: Array.isArray(this.rawData.variations),
            hasProductDetails: Array.isArray(this.rawData.product_details),
            hasFeatures: Array.isArray(this.rawData.features),
            hasRanking: Boolean(this.rawData.bs_rank),
            hasPricing: Boolean(this.rawData.final_price_high || this.rawData.prices_breakdown),
            hasAvailability: Boolean(this.rawData.availability),
            
            // Analyze product_details structure
            detailFields: this.rawData.product_details ? 
                this.rawData.product_details.map(d => d.type) : [],
                
            // Find numeric values for calculations
            numericFields: this.findNumericFields(),
            
            // Identify key identifiers
            identifiers: this.extractIdentifiers()
        };

        return schema;
    }

    private findNumericFields(): NumericFields {
        const numeric: NumericFields = {};
        const text = JSON.stringify(this.rawData);
        
        // Common numeric patterns
        const patterns: Record<string, RegExp> = {
            capacity: /(\d+(?:\.\d+)?)\s*(bottle|cup|liter|gallon|oz|ml)/gi,
            dimensions: /(\d+(?:\.\d+)?)\s*(?:x\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?))?\s*(inch|cm|ft|mm)/gi,
            weight: /(\d+(?:\.\d+)?)\s*(pound|lb|kg|gram|oz)/gi,
            power: /(\d+(?:\.\d+)?)\s*(watt|w|amp|volt|v)/gi,
            temperature: /(\d+(?:\.\d+)?)\s*(?:to\s*(\d+(?:\.\d+)?))?\s*°?[CF]/gi,
            price: /\$(\d+(?:\.\d+)?)/gi,
            rating: /(\d+(?:\.\d+)?)\s*(?:out\s*of\s*5|\/5|\*)/gi
        };

        Object.keys(patterns).forEach(key => {
            const matches = [...text.matchAll(patterns[key])];
            if (matches.length > 0) {
                numeric[key as keyof NumericFields] = matches.map(m => ({
                    value: parseFloat(m[1]),
                    unit: m[2] || m[3] || '',
                    context: m[0]
                }));
            }
        });

        return numeric;
    }

    private extractIdentifiers(): ProductIdentifiers {
        return {
            asin: this.rawData.asin,
            model: this.rawData.model_number,
            brand: this.rawData.brand,
            sku: this.rawData.productId,
            category: this.rawData.categories?.[0] || 'Unknown'
        };
    }

    // 3. CATEGORY-SPECIFIC EXTRACTORS
    private loadCategoryExtractors(): BaseExtractor {
        const extractors: Record<string, BaseExtractor> = {
            appliances: new ApplianceExtractor(),
            electronics: new ElectronicsExtractor(),
            clothing: new ClothingExtractor(),
            books: new BookExtractor(),
            beauty: new BeautyExtractor(),
            sports: new SportsExtractor(),
            automotive: new AutomotiveExtractor(),
            home_garden: new HomeGardenExtractor()
        };

        return extractors[this.category] || new GenericExtractor();
    }

    // 4. ADAPTIVE FEATURE EXTRACTION
    public extractFeatures(): ExtractedFeatures {
        const baseFeatures = this.extractors.extractFeatures(this.rawData, this.schema);
        const universalFeatures = this.extractUniversalFeatures();
        
        return {
            ...universalFeatures,
            ...baseFeatures,
            category: this.category,
            confidence: this.calculateExtractionConfidence()
        };
    }

    private extractUniversalFeatures(): UniversalFeatures {
        // Features that apply to most products
        return {
            basic: {
                title: this.rawData.title,
                brand: this.rawData.brand,
                images: this.rawData.images || [],
                availability: this.rawData.availability
            },
            social_proof: this.schema.hasReviews ? {
                rating: this.rawData.rating,
                reviewCount: this.rawData.reviews_count,
                reviewBreakdown: this.rawData.product_rating_object
            } : null,
            market_data: this.schema.hasRanking ? {
                rank: this.rawData.bs_rank,
                category_rank: this.rawData.bs_category,
                monthly_sales: this.rawData.bought_past_month
            } : null
        };
    }

    private calculateExtractionConfidence(): string {
        let score = 0;
        const maxScore = 10;

        if (this.schema.hasImages) score += 1;
        if (this.schema.hasReviews) score += 2;
        if (this.schema.hasProductDetails) score += 2;
        if (this.schema.hasFeatures) score += 2;
        if (this.schema.hasRanking) score += 1;
        if (this.schema.hasVariations) score += 1;
        if (Object.keys(this.schema.numericFields).length > 2) score += 1;

        return (score / maxScore * 100).toFixed(0);
    }

    public generateProcessingNotes(): string[] {
        const notes: string[] = [];
        
        notes.push(`Detected category: ${this.category}`);
        notes.push(`Data completeness: ${this.calculateExtractionConfidence()}%`);
        
        if (this.schema.hasReviews) {
            notes.push('Has customer reviews for sentiment analysis');
        }
        
        if (this.schema.hasVariations) {
            notes.push('Has product variations for comparison');
        }
        
        if (Object.keys(this.schema.numericFields).length > 0) {
            notes.push(`Found ${Object.keys(this.schema.numericFields).length} numeric field types`);
        }
        
        return notes;
    }
}

// CATEGORY-SPECIFIC EXTRACTORS
interface ApplianceSpecifications {
    capacity: any;
    dimensions: any;
    energy_rating: ProductDetail[] | null;
    noise_level: any;
}

interface ApplianceUniqueFeatures {
    temperature_control: boolean;
    smart_features: string[];
    safety_features: string[];
}

interface ApplianceCalculators {
    energy_cost: (rate?: number) => string | null;
    space_requirement: () => any;
}

interface ApplianceFeatures {
    specifications: ApplianceSpecifications;
    unique_features: ApplianceUniqueFeatures;
    calculators: ApplianceCalculators;
}

class ApplianceExtractor extends BaseExtractor {
    extractFeatures(data: RawProductData, schema: ProductSchema): ApplianceFeatures {
        return {
            specifications: {
                capacity: this.extractCapacity(data, schema),
                dimensions: this.extractDimensions(data, schema),
                energy_rating: this.extractEnergyInfo(data),
                noise_level: this.extractNoiseLevel(data)
            },
            unique_features: {
                temperature_control: this.hasTemperatureControl(data),
                smart_features: this.extractSmartFeatures(data),
                safety_features: this.extractSafetyFeatures(data)
            },
            calculators: {
                energy_cost: (rate?: number) => this.calculateEnergyCost(data, rate),
                space_requirement: () => this.calculateSpaceNeeds(data, schema)
            }
        };
    }

    private extractCapacity(data: RawProductData, schema: ProductSchema): any {
        // Look in multiple places for capacity
        const sources = [
            data.product_details?.find(d => d.type.toLowerCase().includes('capacity')),
            schema.numericFields.capacity?.[0],
            data.title?.match(/(\d+)\s*(bottle|cup|liter)/i)
        ].filter(Boolean);

        return sources[0] || null;
    }

    private extractDimensions(data: RawProductData, schema: ProductSchema): any {
        return schema.numericFields.dimensions || null;
    }

    private extractEnergyInfo(data: RawProductData): ProductDetail[] | null {
        const energyDetails = data.product_details?.filter(d => 
            d.type.toLowerCase().includes('energy') || 
            d.type.toLowerCase().includes('wattage') ||
            d.type.toLowerCase().includes('consumption')
        ) || [];

        return energyDetails.length > 0 ? energyDetails : null;
    }

    private extractNoiseLevel(data: RawProductData): any {
        const noiseDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('noise') ||
            d.type.toLowerCase().includes('decibel') ||
            d.type.toLowerCase().includes('db')
        );
        return noiseDetail || null;
    }

    private hasTemperatureControl(data: RawProductData): boolean {
        const indicators = ['temperature', 'cooling', 'heating', 'thermostat'];
        const text = JSON.stringify(data).toLowerCase();
        return indicators.some(indicator => text.includes(indicator));
    }

    private extractSmartFeatures(data: RawProductData): string[] {
        const smartKeywords = ['wifi', 'app', 'smart', 'connected', 'bluetooth', 'voice'];
        const text = JSON.stringify(data).toLowerCase();
        return smartKeywords.filter(keyword => text.includes(keyword));
    }

    private extractSafetyFeatures(data: RawProductData): string[] {
        const safetyKeywords = ['safety', 'lock', 'child proof', 'automatic shut-off', 'overheat protection'];
        const text = JSON.stringify(data).toLowerCase();
        return safetyKeywords.filter(keyword => text.includes(keyword));
    }

    private calculateEnergyCost(data: RawProductData, electricityRate: number = 0.13): string | null {
        const energyDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('energy')
        );
        
        if (energyDetail) {
            const match = energyDetail.value.match(/([\d.]+)/);
            if (match) {
                const annualKwh = parseFloat(match[1]);
                return (electricityRate * annualKwh).toFixed(2);
            }
        }
        return null;
    }

    private calculateSpaceNeeds(data: RawProductData, schema: ProductSchema): any {
        return schema.numericFields.dimensions || 'Dimensions not available';
    }
}

interface ElectronicsSpecifications {
    display: ProductDetail[] | null;
    connectivity: string[];
    power: any;
    performance: any;
}

interface ElectronicsFeatures {
    specifications: ElectronicsSpecifications;
    compatibility: string[];
    unique_features: {
        wireless_features: string[];
        security_features: string[];
    };
}

class ElectronicsExtractor extends BaseExtractor {
    extractFeatures(data: RawProductData, schema: ProductSchema): ElectronicsFeatures {
        return {
            specifications: {
                display: this.extractDisplayInfo(data),
                connectivity: this.extractConnectivity(data),
                power: this.extractPowerSpecs(data, schema),
                performance: this.extractPerformanceSpecs(data)
            },
            compatibility: this.extractCompatibility(data),
            unique_features: {
                wireless_features: this.extractWirelessFeatures(data),
                security_features: this.extractSecurityFeatures(data)
            }
        };
    }

    private extractDisplayInfo(data: RawProductData): ProductDetail[] | null {
        const displayKeywords = ['screen', 'display', 'resolution', 'inch', '"'];
        const details = data.product_details?.filter(d => 
            displayKeywords.some(keyword => d.type.toLowerCase().includes(keyword))
        ) || [];
        
        return details.length > 0 ? details : null;
    }

    private extractConnectivity(data: RawProductData): string[] {
        const connectivityKeywords = ['wifi', 'bluetooth', 'usb', 'hdmi', 'ethernet'];
        const text = JSON.stringify(data).toLowerCase();
        return connectivityKeywords.filter(keyword => text.includes(keyword));
    }

    private extractPowerSpecs(data: RawProductData, schema: ProductSchema): any {
        return schema.numericFields.power || null;
    }

    private extractPerformanceSpecs(data: RawProductData): any {
        const performanceDetails = data.product_details?.filter(d => 
            d.type.toLowerCase().includes('processor') ||
            d.type.toLowerCase().includes('memory') ||
            d.type.toLowerCase().includes('storage')
        ) || [];
        
        return performanceDetails.length > 0 ? performanceDetails : null;
    }

    private extractCompatibility(data: RawProductData): string[] {
        const compatibilityKeywords = ['compatible', 'works with', 'supports'];
        const text = JSON.stringify(data).toLowerCase();
        const compatibility: string[] = [];
        
        compatibilityKeywords.forEach(keyword => {
            if (text.includes(keyword)) {
                compatibility.push(keyword);
            }
        });
        
        return compatibility;
    }

    private extractWirelessFeatures(data: RawProductData): string[] {
        const wirelessKeywords = ['wifi', 'bluetooth', 'wireless', 'nfc', '5g', 'cellular'];
        const text = JSON.stringify(data).toLowerCase();
        return wirelessKeywords.filter(keyword => text.includes(keyword));
    }

    private extractSecurityFeatures(data: RawProductData): string[] {
        const securityKeywords = ['encryption', 'secure', 'biometric', 'password', 'fingerprint'];
        const text = JSON.stringify(data).toLowerCase();
        return securityKeywords.filter(keyword => text.includes(keyword));
    }
}

interface ClothingSpecifications {
    sizes: string[];
    materials: string[];
    colors: string[];
    care_instructions: string[];
}

interface ClothingFeatures {
    specifications: ClothingSpecifications;
    fit_guide: any;
    style_attributes: string[];
}

class ClothingExtractor extends BaseExtractor {
    extractFeatures(data: RawProductData): ClothingFeatures {
        return {
            specifications: {
                sizes: this.extractSizes(data),
                materials: this.extractMaterials(data),
                colors: this.extractColors(data),
                care_instructions: this.extractCareInstructions(data)
            },
            fit_guide: this.extractFitInformation(data),
            style_attributes: this.extractStyleAttributes(data)
        };
    }

    private extractSizes(data: RawProductData): string[] {
        const sizePattern = /size[s]?:?\s*(XS|S|M|L|XL|XXL|\d+)/gi;
        const text = JSON.stringify(data);
        return [...text.matchAll(sizePattern)].map(m => m[1]);
    }

    private extractMaterials(data: RawProductData): string[] {
        const materials = ['cotton', 'polyester', 'wool', 'silk', 'leather', 'denim'];
        const text = JSON.stringify(data).toLowerCase();
        return materials.filter(material => text.includes(material));
    }

    private extractColors(data: RawProductData): string[] {
        if (data.variations) {
            return data.variations.map(v => v.name).filter(name => 
                !name.toLowerCase().includes('size')
            );
        }
        return [];
    }

    private extractCareInstructions(data: RawProductData): string[] {
        const careKeywords = ['wash', 'dry clean', 'iron', 'bleach', 'tumble dry'];
        const text = JSON.stringify(data).toLowerCase();
        return careKeywords.filter(keyword => text.includes(keyword));
    }

    private extractFitInformation(data: RawProductData): any {
        const fitDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('fit') ||
            d.type.toLowerCase().includes('size')
        );
        return fitDetail || null;
    }

    private extractStyleAttributes(data: RawProductData): string[] {
        const styleKeywords = ['casual', 'formal', 'vintage', 'modern', 'classic', 'trendy'];
        const text = JSON.stringify(data).toLowerCase();
        return styleKeywords.filter(keyword => text.includes(keyword));
    }
}

interface BookSpecifications {
    author: string | undefined;
    publisher: string | undefined;
    pages: string | null;
    isbn: string | null;
    publication_date: string | null;
}

interface BookContentInfo {
    genre: string[];
    reading_level: string | null;
    language: string | null;
}

interface BookFeatures {
    specifications: BookSpecifications;
    content_info: BookContentInfo;
}

class BookExtractor extends BaseExtractor {
    extractFeatures(data: RawProductData): BookFeatures {
        return {
            specifications: {
                author: this.extractAuthor(data),
                publisher: this.extractPublisher(data),
                pages: this.extractPageCount(data),
                isbn: this.extractISBN(data),
                publication_date: this.extractPublicationDate(data)
            },
            content_info: {
                genre: this.extractGenre(data),
                reading_level: this.extractReadingLevel(data),
                language: this.extractLanguage(data)
            }
        };
    }

    private extractAuthor(data: RawProductData): string | undefined {
        // Books might have author in different fields
        return data.author || 
               data.brand || 
               data.product_details?.find(d => d.type.toLowerCase().includes('author'))?.value;
    }

    private extractPublisher(data: RawProductData): string | undefined {
        return data.product_details?.find(d => 
            d.type.toLowerCase().includes('publisher')
        )?.value;
    }

    private extractPageCount(data: RawProductData): string | null {
        const pageDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('page')
        );
        return pageDetail ? pageDetail.value : null;
    }

    private extractISBN(data: RawProductData): string | null {
        const isbnDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('isbn')
        );
        return isbnDetail ? isbnDetail.value : null;
    }

    private extractPublicationDate(data: RawProductData): string | null {
        const dateDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('publication') ||
            d.type.toLowerCase().includes('date')
        );
        return dateDetail ? dateDetail.value : null;
    }

    private extractGenre(data: RawProductData): string[] {
        const genres = ['fiction', 'non-fiction', 'mystery', 'romance', 'sci-fi', 'biography'];
        const text = JSON.stringify(data).toLowerCase();
        return genres.filter(genre => text.includes(genre));
    }

    private extractReadingLevel(data: RawProductData): string | null {
        const levelDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('reading level') ||
            d.type.toLowerCase().includes('grade level')
        );
        return levelDetail ? levelDetail.value : null;
    }

    private extractLanguage(data: RawProductData): string | null {
        const languageDetail = data.product_details?.find(d => 
            d.type.toLowerCase().includes('language')
        );
        return languageDetail ? languageDetail.value : 'English';
    }
}

// Placeholder extractors for other categories
class BeautyExtractor extends BaseExtractor {
    extractFeatures(): Record<string, any> {
        return { category_specific: 'beauty_features_placeholder' };
    }
}

class SportsExtractor extends BaseExtractor {
    extractFeatures(): Record<string, any> {
        return { category_specific: 'sports_features_placeholder' };
    }
}

class AutomotiveExtractor extends BaseExtractor {
    extractFeatures(): Record<string, any> {
        return { category_specific: 'automotive_features_placeholder' };
    }
}

class HomeGardenExtractor extends BaseExtractor {
    extractFeatures(): Record<string, any> {
        return { category_specific: 'home_garden_features_placeholder' };
    }
}

// GENERIC FALLBACK EXTRACTOR
interface GenericSpecifications {
    [key: string]: any;
}

interface AvailableData {
    data_completeness: string;
    available_sections: string[];
    field_count: number;
    structured_fields: string[];
}

interface GenericFeatures {
    specifications: GenericSpecifications;
    available_data: AvailableData;
    suggested_features: string[];
}

class GenericExtractor extends BaseExtractor {
    extractFeatures(data: RawProductData, schema: ProductSchema): GenericFeatures {
        return {
            specifications: this.extractGenericSpecs(data, schema),
            available_data: this.listAvailableData(data, schema),
            suggested_features: this.suggestPossibleFeatures(data, schema)
        };
    }

    private extractGenericSpecs(data: RawProductData, schema: ProductSchema): GenericSpecifications {
        const specs: GenericSpecifications = {};
        
        // Extract from product_details if available
        if (schema.hasProductDetails && data.product_details) {
            data.product_details.forEach(detail => {
                specs[detail.type.toLowerCase().replace(/\s+/g, '_')] = detail.value;
            });
        }

        // Extract from numeric fields
        Object.keys(schema.numericFields).forEach(key => {
            specs[key] = schema.numericFields[key as keyof NumericFields];
        });

        return specs;
    }

    private listAvailableData(data: RawProductData, schema: ProductSchema): AvailableData {
        return {
            data_completeness: `${schema.confidence || '0'}%`,
            available_sections: Object.keys(schema).filter(key => schema[key as keyof ProductSchema]),
            field_count: Object.keys(data).length,
            structured_fields: schema.detailFields || []
        };
    }

    private suggestPossibleFeatures(data: RawProductData, schema: ProductSchema): string[] {
        const suggestions: string[] = [];

        if (schema.hasReviews) {
            suggestions.push('Review sentiment analysis');
            suggestions.push('Customer satisfaction metrics');
        }

        if (schema.hasRanking) {
            suggestions.push('Market position analysis');
            suggestions.push('Competitive benchmarking');
        }

        if (schema.hasVariations) {
            suggestions.push('Product comparison matrix');
            suggestions.push('Option recommendation engine');
        }

        if (schema.numericFields.dimensions) {
            suggestions.push('Space planning tools');
            suggestions.push('Fit calculators');
        }

        return suggestions;
    }
}

// MAIN ADAPTIVE PROCESSOR
interface ProcessedProduct {
    metadata: {
        detected_category: string;
        data_completeness: string;
        available_features: string[];
    };
    extracted_features: ExtractedFeatures;
    processing_notes: string[];
}

class ProductProcessor {
    static process(productData: RawProductData): ProcessedProduct {
        const intelligence = new AdaptiveProductIntelligence(productData);
        
        return {
            metadata: {
                detected_category: intelligence['category'],
                data_completeness: intelligence['calculateExtractionConfidence'](),
                available_features: Object.keys(intelligence['schema']).filter(k => intelligence['schema'][k as keyof ProductSchema])
            },
            extracted_features: intelligence.extractFeatures(),
            processing_notes: intelligence.generateProcessingNotes()
        };
    }
}



export { 
    AdaptiveProductIntelligence, 
    ProductProcessor,
    type RawProductData,
    type ProcessedProduct,
    type ExtractedFeatures
};