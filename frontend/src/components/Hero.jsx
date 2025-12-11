import React from 'react'

const Hero = () => {
  return (
    <div className="bg-white text-gray-800">
      
    
 

   
    <section id="home" class="relative h-screen bg-linear-to-br from-gray-800 to-gray-700 flex items-center justify-center text-white">
        <div class="absolute inset-0 bg-black opacity-20"></div>
        <div class="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h1 class="text-5xl md:text-6xl font-bold mb-4 animate-fadeInUp">Transform Your Living Space</h1>
            <p class="text-xl md:text-2xl mb-8 animate-fadeInUp-delay-1">Discover premium furniture crafted for comfort and style</p>
            <a href="#shop" class="inline-block px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all transform hover:-translate-y-1 hover:shadow-2xl animate-fadeInUp-delay-2">Shop Now</a>
        </div>
    </section>

    
    <div id="categories" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 class="text-4xl font-bold text-center text-gray-800 mb-12">Browse Categories</h2>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all transform hover:-translate-y-3 hover:shadow-2xl">
                <div class="bg-linear-to-br from-orange-500 to-orange-600 text-white p-12 text-center text-5xl">
                    <i class="fas fa-couch"></i>
                </div>
                <div class="p-6 text-center font-semibold text-gray-800 text-lg">Sofas</div>
            </div>
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all transform hover:-translate-y-3 hover:shadow-2xl">
                <div class="bg-linear-to-br from-orange-500 to-orange-600 text-white p-12 text-center text-5xl">
                    <i class="fas fa-bed"></i>
                </div>
                <div class="p-6 text-center font-semibold text-gray-800 text-lg">Beds</div>
            </div>
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all transform hover:-translate-y-3 hover:shadow-2xl">
                <div class="bg-linear-to-br from-orange-500 to-orange-600 text-white p-12 text-center text-5xl">
                    <i class="fas fa-chair"></i>
                </div>
                <div class="p-6 text-center font-semibold text-gray-800 text-lg">Chairs</div>
            </div>
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all transform hover:-translate-y-3 hover:shadow-2xl">
                <div class="bg-linear-to-br from-orange-500 to-orange-600 text-white p-12 text-center text-5xl">
                    <i class="fas fa-table"></i>
                </div>
                <div class="p-6 text-center font-semibold text-gray-800 text-lg">Tables</div>
            </div>
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all transform hover:-translate-y-3 hover:shadow-2xl">
                <div class="bg-linear-to-br from-orange-500 to-orange-600 text-white p-12 text-center text-5xl">
                    <i class="fas fa-door-closed"></i>
                </div>
                <div class="p-6 text-center font-semibold text-gray-800 text-lg">Wardrobes</div>
            </div>
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all transform hover:-translate-y-3 hover:shadow-2xl">
                <div class="bg-linear-to-br from-orange-500 to-orange-600 text-white p-12 text-center text-5xl">
                    <i class="fas fa-paint-brush"></i>
                </div>
                <div class="p-6 text-center font-semibold text-gray-800 text-lg">Decor</div>
            </div>
        </div>
    </div>

    
    <section class="bg-linear-to-br from-purple-600 to-purple-800 text-white py-20 my-16">
        <div class="max-w-7xl mx-auto px-4 text-center">
            <h2 class="text-5xl font-bold mb-4">Up to 50% Off</h2>
            <p class="text-2xl mb-8">Premium Furniture Collection - Limited Time Offer</p>
            <a href="#shop" class="inline-block px-10 py-4 bg-white text-purple-700 font-semibold rounded-full hover:scale-105 transition-transform">Shop Deals</a>
        </div>
    </section>

    
    <div id="shop" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 class="text-4xl font-bold text-center text-gray-800 mb-12">Trending Products</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
           
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden transition-all transform hover:-translate-y-2 hover:shadow-2xl group">
                <div class="relative h-64 bg-gray-100 flex items-center justify-center text-gray-300 text-6xl overflow-hidden">
                    <i class="fas fa-couch"></i>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button class="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full transform scale-0 group-hover:scale-100 transition-transform">Quick View</button>
                    </div>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Modern L-Shaped Sofa</h3>
                    <div class="text-yellow-500 mb-2">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                    </div>
                    <div class="text-2xl font-bold text-orange-500">
                        $899 <span class="text-base text-gray-400 line-through ml-2">$1,299</span>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-2xl shadow-lg overflow-hidden transition-all transform hover:-translate-y-2 hover:shadow-2xl group">
                <div class="relative h-64 bg-gray-100 flex items-center justify-center text-gray-300 text-6xl overflow-hidden">
                    <i class="fas fa-bed"></i>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button class="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full transform scale-0 group-hover:scale-100 transition-transform">Quick View</button>
                    </div>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">King Size Platform Bed</h3>
                    <div class="text-yellow-500 mb-2">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <div class="text-2xl font-bold text-orange-500">
                        $1,299 <span class="text-base text-gray-400 line-through ml-2">$1,799</span>
                    </div>
                </div>
            </div>

            
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden transition-all transform hover:-translate-y-2 hover:shadow-2xl group">
                <div class="relative h-64 bg-gray-100 flex items-center justify-center text-gray-300 text-6xl overflow-hidden">
                    <i class="fas fa-chair"></i>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button class="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full transform scale-0 group-hover:scale-100 transition-transform">Quick View</button>
                    </div>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Ergonomic Office Chair</h3>
                    <div class="text-yellow-500 mb-2">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="far fa-star"></i>
                    </div>
                    <div class="text-2xl font-bold text-orange-500">
                        $349 <span class="text-base text-gray-400 line-through ml-2">$499</span>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-2xl shadow-lg overflow-hidden transition-all transform hover:-translate-y-2 hover:shadow-2xl group">
                <div class="relative h-64 bg-gray-100 flex items-center justify-center text-gray-300 text-6xl overflow-hidden">
                    <i class="fas fa-table"></i>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button class="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full transform scale-0 group-hover:scale-100 transition-transform">Quick View</button>
                    </div>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Dining Table Set</h3>
                    <div class="text-yellow-500 mb-2">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <div class="text-2xl font-bold text-orange-500">
                        $699 <span class="text-base text-gray-400 line-through ml-2">$999</span>
                    </div>
                </div>
            </div>

           
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden transition-all transform hover:-translate-y-2 hover:shadow-2xl group">
                <div class="relative h-64 bg-gray-100 flex items-center justify-center text-gray-300 text-6xl overflow-hidden">
                    <i class="fas fa-door-closed"></i>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button class="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full transform scale-0 group-hover:scale-100 transition-transform">Quick View</button>
                    </div>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Sliding Door Wardrobe</h3>
                    <div class="text-yellow-500 mb-2">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                    </div>
                    <div class="text-2xl font-bold text-orange-500">
                        $1,499 <span class="text-base text-gray-400 line-through ml-2">$2,199</span>
                    </div>
                </div>
            </div>

         
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden transition-all transform hover:-translate-y-2 hover:shadow-2xl group">
                <div class="relative h-64 bg-gray-100 flex items-center justify-center text-gray-300 text-6xl overflow-hidden">
                    <i class="fas fa-lightbulb"></i>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button class="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full transform scale-0 group-hover:scale-100 transition-transform">Quick View</button>
                    </div>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Designer Floor Lamp</h3>
                    <div class="text-yellow-500 mb-2">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="far fa-star"></i>
                    </div>
                    <div class="text-2xl font-bold text-orange-500">
                        $149 <span class="text-base text-gray-400 line-through ml-2">$229</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

   
    <section class="bg-gray-50 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="text-4xl font-bold text-center text-gray-800 mb-12">What Our Customers Say</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              
                <div class="bg-white p-8 rounded-2xl shadow-lg transition-all transform hover:-translate-y-2 hover:shadow-2xl">
                    <p class="text-gray-600 italic mb-6 leading-relaxed">"Absolutely love my new sofa from Leo Furniture! The quality is exceptional and the delivery was super fast. Highly recommend!"</p>
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-linear-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center text-white font-semibold text-lg">SJ</div>
                        <div class="ml-4">
                            <h4 class="font-semibold text-gray-800">Sarah Johnson</h4>
                            <div class="text-yellow-500">★★★★★</div>
                        </div>
                    </div>
                </div>

                
                <div class="bg-white p-8 rounded-2xl shadow-lg transition-all transform hover:-translate-y-2 hover:shadow-2xl">
                    <p class="text-gray-600 italic mb-6 leading-relaxed">"Best furniture shopping experience ever! The staff was helpful, and the product exceeded my expectations. Will definitely shop again."</p>
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-linear-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center text-white font-semibold text-lg">MC</div>
                        <div class="ml-4">
                            <h4 class="font-semibold text-gray-800">Michael Chen</h4>
                            <div class="text-yellow-500">★★★★★</div>
                        </div>
                    </div>
                </div>

                
                <div class="bg-white p-8 rounded-2xl shadow-lg transition-all transform hover:-translate-y-2 hover:shadow-2xl">
                    <p class="text-gray-600 italic mb-6 leading-relaxed">"Great value for money! The dining set I purchased looks amazing in my home. Leo Furniture has a customer for life!"</p>
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-linear-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center text-white font-semibold text-lg">EP</div>
                        <div class="ml-4">
                            <h4 class="font-semibold text-gray-800">Emily Parker</h4>
                            <div class="text-yellow-500">★★★★★</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

   
    <footer id="contact" class="bg-gray-800 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                
                <div>
                    <h3 class="text-xl font-bold mb-4 text-orange-500">About Leo Furniture</h3>
                    <p class="text-gray-300 mb-4">We bring premium quality furniture to transform your living spaces with style and comfort.</p>
                    <div class="flex space-x-4">
                        <a href="#" class="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" class="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="#" class="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                            <i class="fab fa-twitter"></i>
                        </a>
                        <a href="#" class="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                            <i class="fab fa-pinterest"></i>
                        </a>
                    </div>
                </div>

            
                <div>
                    <h3 class="text-xl font-bold mb-4 text-orange-500">Quick Links</h3>
                    <ul class="space-y-2">
                        <li><a href="#about" class="text-gray-300 hover:text-orange-500 transition-colors">About Us</a></li>
                        <li><a href="#shop" class="text-gray-300 hover:text-orange-500 transition-colors">Shop</a></li>
                        <li><a href="#categories" class="text-gray-300 hover:text-orange-500 transition-colors">Categories</a></li>
                        <li><a href="#contact" class="text-gray-300 hover:text-orange-500 transition-colors">Contact</a></li>
                    </ul>
                </div>

               
                <div>
                    <h3 class="text-xl font-bold mb-4 text-orange-500">Policies</h3>
                    <ul class="space-y-2">
                        <li><a href="#" class="text-gray-300 hover:text-orange-500 transition-colors">Shipping Policy</a></li>
                        <li><a href="#" class="text-gray-300 hover:text-orange-500 transition-colors">Return Policy</a></li>
                        <li><a href="#" class="text-gray-300 hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                        <li><a href="#" class="text-gray-300 hover:text-orange-500 transition-colors">Terms & Conditions</a></li>
                    </ul>
                </div>

                
                <div>
                    <h3 class="text-xl font-bold mb-4 text-orange-500">Newsletter</h3>
                    <p class="text-gray-300 mb-4">Subscribe for exclusive deals and updates</p>
                    <form class="flex">
                        <input type="email" placeholder="Your email" class="flex-1 px-4 py-2 rounded-l-full text-gray-800 outline-none"></input>
                        <button type="submit" class="px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded-r-full font-semibold transition-colors">Subscribe</button>
                    </form>
                </div>
            </div>
            
            <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                <p>&copy; 2024 Leo Furniture. All rights reserved. Designed with ❤️</p>
            </div>
        </div>
    </footer>

    </div>
  )
}


export default Hero
