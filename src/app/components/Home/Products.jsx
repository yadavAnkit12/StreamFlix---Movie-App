import { getAllMovies } from "@/app/api-services/Api";
import Link from "next/link";

const Product = async () => {

    const allProducts = await getAllMovies();
    const products = Array.isArray(allProducts)
        ? allProducts.slice(0, 4)
        : Array.isArray(allProducts?.data)
            ? allProducts.data.slice(0, 4)
            : [];

    return (
        <section className="bg-slate-900 py-20 px-8">
            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold text-white text-center mb-4">
                    Trending Now
                </h2>

                <p className="text-slate-400 text-center mb-14">
                    Top picks everyone is streaming right now
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2 shadow-xl"
                        >
                            <img
                                src={product.poster}
                                alt={product.title}
                                className="w-full h-56 object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    {product.title}
                                </h3>

                                <p className="text-cyan-400 font-medium mb-4">
                                    {product.genre} • {product.year}
                                </p>

                                <button className="w-full bg-cyan-500 text-white py-2 rounded-xl hover:bg-cyan-600 transition">
                                    <Link href={`/watch-now/movie/${product.id}`} className="block text-center">
                                        Watch now
                                    </Link>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Product;