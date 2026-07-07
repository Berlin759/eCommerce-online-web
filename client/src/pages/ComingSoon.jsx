import { Sparkles, Shirt, Heart, Mail } from "lucide-react";
import ComingSoonFooter from "../components/ComingSoonFooter";
import { logo } from "../assets/images";
import { siteName } from "../data/siteConfig";

export default function ComingSoon() {
    return (
        <>
            <title>{siteName} - Coming Soon</title>
            <meta
                name="description"
                content={`${siteName} - Premium Fashion & Clothing. Discover the latest trends in fashion.`}
            />
            <meta property="og:title" content={`${siteName} - Coming Soon`} />
            <meta
                property="og:description"
                content="Premium Fashion & Clothing. Discover the latest trends in fashion."
            />
            <meta property="og:type" content="website" />
            <meta name="robots" content="index, follow" />

            <div className="min-h-screen bg-dark flex flex-col">
                <div className="flex-grow flex items-center justify-center px-4 py-12">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="inline-flex items-center justify-center w-32 h-32 mb-6 rounded-full overflow-hidden border border-brand-400/40 shadow-[0_0_25px_rgba(99,102,241,0.3)] bg-dark">
                                <img
                                    src={logo}
                                    alt={`${siteName} Logo`}
                                    className="object-contain"
                                />
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
                            {siteName}
                        </h1>

                        <div className="flex items-center justify-center gap-2 mb-6">
                            <Sparkles className="w-6 h-6 text-brand-400" />
                            <p className="text-xl md:text-2xl text-brand-400 font-medium">
                                Coming Soon
                            </p>
                            <Sparkles className="w-6 h-6 text-brand-400" />
                        </div>

                        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                            Premium Fashion & Clothing. Get ready to experience the latest trends
                            in fashion with curated collections for every style and occasion.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Shirt className="w-6 h-6 text-brand-400" />
                                </div>
                                <h3 className="text-white font-semibold mb-2">
                                    Trendy Collections
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Curated styles for every occasion
                                </p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Sparkles className="w-6 h-6 text-brand-400" />
                                </div>
                                <h3 className="text-white font-semibold mb-2">
                                    Premium Quality
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Fabrics crafted for comfort and style
                                </p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Heart className="w-6 h-6 text-brand-400" />
                                </div>
                                <h3 className="text-white font-semibold mb-2">
                                    Easy Returns
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    15-day hassle-free return policy
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <ComingSoonFooter />
            </div>
        </>
    );
}
