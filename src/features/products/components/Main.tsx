export default function MainPage() {
  return (
    <main className="max-w-7xl mx-auto py-6 px-4 md:px-0 space-y-6">
      {/* Hero Section & Side Banners */}
      <div className="grid grid-cols-12 gap-2 h-[400px]">
        <div className="col-span-8 relative rounded-sm overflow-hidden group">
          <img
            className="w-full h-full object-cover"
            data-alt="Vibrant orange e-commerce promotional banner for big sale"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV1pWwxMO_9FywrAi9xQCAoP-Mc1LcCjxDxnEgZCMLqjC3yfNN0ZA1wc4ic5Gfw572MgKlG9XkC4pCzTaG9oSPg4xgPfPkPTCdOR3Zc1Zeol8lqw8qLqKCmQ0LZCgjltKmAA0_1q5E6rmRoLVLqKxhhKn9wlG7SZvDnZDeNmqN1oiDw1qGUqyDiGDA_zrhzHM0PL_6q9QZVDETHY-lmXpTmZtFpCrETsUcd7qdHCFNQOCgl603tVvCV0SY_c_QUOSoculRludTgxNx"
          />
          <div className="absolute inset-0 bg-black/10"></div>
          {/* Carousel Nav */}
          <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/20 text-white p-2 rounded-full hidden group-hover:block">
            <i className="material-icons">chevron_left</i>
          </button>
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 text-white p-2 rounded-full hidden group-hover:block">
            <i className="material-icons">chevron_right</i>
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-white/50"></div>
            <div className="w-2 h-2 rounded-full bg-white/50"></div>
          </div>
        </div>
        <div className="col-span-4 flex flex-col gap-2">
          <div className="h-1/2 rounded-sm overflow-hidden">
            <img
              className="w-full h-full object-cover"
              data-alt="Luxury fashion promo banner with bright lighting"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqC4qu7iSFzcnqSK4mrVuNQHvtXpo6CYQpmtiegZ8ye73kuppBipSHVvl4pB_okpx41fMr7IcDfSeNJZuApMT4svX8U4fb2A22Td63aVU2MKd9jvLpTc-ioz3IQc6fxRcyNgpiB9qZL4pEj4ITGv854s4eUJOE7dFqb7j1m3uDGYEd9ldQa5QrFL-4hYyuhXTkfNY1XmwSKVt4QQa_UMUjK_I2RlbzIXevBKxTiFL1Ps7UfQYiKVOtV9qlXR6Qt5dFFib4coTkw6td"
            />
          </div>
          <div className="h-1/2 rounded-sm overflow-hidden">
            <img
              className="w-full h-full object-cover"
              data-alt="Modern tech gadgets sale banner minimalist style"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhbfI2lZBYHBBHed2STdOVPK8nrTnPCkjWOn0sAHYrpUhBO8HkqlwOMyOzlvuxx_axxVLE9Er6bSj6c-7KXsFtYK8ABjbHN6basMEZn-R2ncZIfuBJ-FhS9iP7zBFdyxRyqGZFbL8D9glCB2PDa43EN4ektjafHLmBdGHNdoO5bkgsalHnrw5Iv61e1a51e-ir8RKdQA4yEa4-5Z8bUppaiV9THPHYsd0MqZZE_XXzyPOt5VJU1cUuQhYJycHnQUViD7XjjZVQgNTP"
            />
          </div>
        </div>
      </div>
      {/* Categories Grid */}
      <section className="bg-white rounded-sm shopee-shadow overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-gray-500 uppercase font-medium tracking-wider text-sm">
            Categories
          </h2>
        </div>
        <div className="grid grid-cols-5 md:grid-cols-10 divide-x divide-y divide-gray-50">
          {/* Category Item */}
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">
                phone_iphone
              </i>
            </div>
            <span className="text-xs text-center text-gray-700">
              Electronics
            </span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">checkroom</i>
            </div>
            <span className="text-xs text-center text-gray-700">Fashion</span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">face</i>
            </div>
            <span className="text-xs text-center text-gray-700">Beauty</span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">kitchen</i>
            </div>
            <span className="text-xs text-center text-gray-700">Home</span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">toys</i>
            </div>
            <span className="text-xs text-center text-gray-700">
              Toys &amp; Kids
            </span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">
                fitness_center
              </i>
            </div>
            <span className="text-xs text-center text-gray-700">Sports</span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">menu_book</i>
            </div>
            <span className="text-xs text-center text-gray-700">Books</span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">pets</i>
            </div>
            <span className="text-xs text-center text-gray-700">Pets</span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">computer</i>
            </div>
            <span className="text-xs text-center text-gray-700">Computing</span>
          </a>
          <a
            className="flex flex-col items-center p-4 hover:shadow-inner transition-shadow group"
            href="#"
          >
            <div className="w-20 h-20 bg-background-light rounded-full mb-3 flex items-center justify-center group-hover:scale-105 transition-transform">
              <i className="material-icons text-primary text-3xl">
                directions_car
              </i>
            </div>
            <span className="text-xs text-center text-gray-700">
              Automotive
            </span>
          </a>
        </div>
      </section>
      {/* Flash Sale */}
      <section className="bg-white rounded-sm shopee-shadow p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-primary italic uppercase flex items-center gap-2">
              <i className="material-icons text-primary">bolt</i> FLASH SALE
            </h2>
            <div className="flex items-center gap-1.5 font-bold">
              <span className="bg-black text-white px-1.5 py-0.5 rounded text-sm">
                02
              </span>
              <span className="text-black font-bold">:</span>
              <span className="bg-black text-white px-1.5 py-0.5 rounded text-sm">
                45
              </span>
              <span className="text-black font-bold">:</span>
              <span className="bg-black text-white px-1.5 py-0.5 rounded text-sm">
                18
              </span>
            </div>
          </div>
          <a
            className="text-primary flex items-center gap-1 text-sm font-medium hover:underline"
            href="#"
          >
            See All <i className="material-icons text-sm">chevron_right</i>
          </a>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {/* Flash Sale Item */}
          <div className="relative cursor-pointer group">
            <div className="relative aspect-square overflow-hidden mb-2">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                data-alt="Red Nike sneaker discounted for flash sale"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGnXQLbk-4_EObRAPiUJP-4S6NT2W_b0_JfHfpHR-YQMPv8BKjjUAYkop2UriVGJQte1x9gwfTYzUmkMwqIZtQJM5ol2B0-ZJpjcJJvNHbyvxbUwDSG2NW9VTZrPPtBrJs98A3xCR7IRLXePL-k5Lv4Yj8rE5I1CZoKUsAwLZS2Ev8p2ROtk37wkXElLFn9rTe1oVo6Cm_EbRLXOCVzMBWReylSKByLbz9mBkY-zsvS_B6Vi45ashU6XVQjQDk9fjpgxROIZIR1yNB"
              />
              <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
                <span className="text-primary font-bold">50%</span>
                <span className="text-white text-[9px] font-bold">OFF</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-primary text-lg font-bold">₫450.000</span>
              <div className="w-full bg-gray-200 h-4 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 w-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 w-3/4"></div>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                  75% Sold
                </span>
              </div>
            </div>
          </div>
          {/* Repeat Flash Sale Item */}
          <div className="relative cursor-pointer group">
            <div className="relative aspect-square overflow-hidden mb-2">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                data-alt="Modern wireless headphones on sale"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjmKhlQ2Y517aWJRgD3nLmczChYViAbdODZyLtzIJkvZQXd_0TzzW_1lNivBJCWi4v2c7z8_WT-F42WN-dawA-axNlkJ06w-uMTAsW4z652VDQd8ZXpGIXwUi6C3fEow8VXkSRSudcNoGIjmxs95GGmsUIRPLu0HCaVggKdSPbcaIGefjJ8Eo5ScduESKelJ37s4rdanaRTilUjNkNJcs0wIQKbVA8sCZR87Elac5HnP6TvxRoLwBWxTCdY9BXjkiwPsglrGuNR2Tv"
              />
              <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
                <span className="text-primary font-bold">30%</span>
                <span className="text-white text-[9px] font-bold">OFF</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-primary text-lg font-bold">₫1.200.000</span>
              <div className="w-full bg-gray-200 h-4 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 w-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 w-1/4"></div>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                  25% Sold
                </span>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="relative cursor-pointer group">
            <div className="relative aspect-square overflow-hidden mb-2">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                data-alt="Classic aviator sunglasses promo image"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy0CLRshLFIH5vCEr7CHFjMp0GQ6ooYjqLmn1Qqf4lVVPwyLTB23nxt6va6YhSe5QaUc7ypehCORjSyYDKKAzZaB6F40qX6uWHfYeL7DjU054UL4CEP9p9nrsB_6MK4gAyqsQ2dfxdEv5WGwsUpvQ16-BPJNR5hV6wcsnUNmhEzkvU_UAk5DASqLe_jHQGjtX7WlEuzJxPeqtBJMTTBUQTVohU3n147KSkb0cHx7N5cceu5UEuCXLriSYfSXMD8Lp5pQ9hRP3HHAhz"
              />
              <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
                <span className="text-primary font-bold">25%</span>
                <span className="text-white text-[9px] font-bold">OFF</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-primary text-lg font-bold">₫320.000</span>
              <div className="w-full bg-gray-200 h-4 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 w-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 w-1/2"></div>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                  50% Sold
                </span>
              </div>
            </div>
          </div>
          {/* Card 4 */}
          <div className="relative cursor-pointer group">
            <div className="relative aspect-square overflow-hidden mb-2">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                data-alt="Retro polaroid camera flash deal"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwhJihbzYN6m1txJ6bw3PfoqDhZ-1HP-KS7O69oz3u1z5rOjBXjUIUImz7quUK42KQW03t-M2ACO0qwdxWZF-ucC478I7IImLMksJkGKvOY1vFCGMR9sS1YYFwjE5ir9PS1KTPcmteo2pJdUuFGrTT938zFUDqmWBWlgfA50oaE_VQgMYYLucsP4af7MUVFU02VwOmnYug_h0wJ6ZxvUP7pHD3MMgm6mIepoRS-F1J2sog9BkmzUImMW6FY3jj0gCT4i6KkeewteQg"
              />
              <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
                <span className="text-primary font-bold">15%</span>
                <span className="text-white text-[9px] font-bold">OFF</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-primary text-lg font-bold">₫2.500.000</span>
              <div className="w-full bg-gray-200 h-4 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 w-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 w-1/5"></div>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                  Just Started
                </span>
              </div>
            </div>
          </div>
          {/* Card 5 */}
          <div className="relative cursor-pointer group">
            <div className="relative aspect-square overflow-hidden mb-2">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                data-alt="Sleek silver smartwatch discounted item"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOoCQabwAarw7VRfNgTDt7GWW4RpIPYsfquOr-VHctqK0s1x80Nver24viVLfEt7SQGBo5Vm6BbfvqQOrfDgSjBtWPHjTLN9AmX6bW1_1v9JQE_jxlpMgAOPxqrCcV_qf00fTe7svtEGD23q5tcN8PL7uPShCX7Q9WvRxmz1YrpC8Vv-d5CS7mFkeuTdE0cE-6AqVHMoeD3SJiN9Kq8fo2DGYmIZqOPrHaiLSa9OFQhfBJbNLaZrd05PmOqONW2cg6KBTxWvCtlAuI"
              />
              <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
                <span className="text-primary font-bold">40%</span>
                <span className="text-white text-[9px] font-bold">OFF</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-primary text-lg font-bold">₫1.850.000</span>
              <div className="w-full bg-gray-200 h-4 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 w-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 w-11/12"></div>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                  Almost Sold Out
                </span>
              </div>
            </div>
          </div>
          {/* Card 6 */}
          <div className="relative cursor-pointer group">
            <div className="relative aspect-square overflow-hidden mb-2">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                data-alt="Classic white Vans sneakers sale"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD45vEjN7EF2MXv_TmWdKp40ysFU0gJldKAnvY5L4oiJh-EgNOqhKhxksPURiOdqUZ4ph4uSKgOcTcCDIwki8Mb4ChZ00j3eXDTre9MuzEKJIzWkqmxnUFo-EBxo1OqlVt_OYm20TP9vVfsH5vYw_iLk7Ff85hb9HJ3G5A7khwEcsvv_xQc7U86EKQA7MOlnNCq8pono9RwpvfKiev5WEKKFHrcmLBnzV7WPmOwZpNzmr8YnRWSE9p_vyy677CvPKu5t_q4KPm1zz3y"
              />
              <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
                <span className="text-primary font-bold">20%</span>
                <span className="text-white text-[9px] font-bold">OFF</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-primary text-lg font-bold">₫890.000</span>
              <div className="w-full bg-gray-200 h-4 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 w-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 w-1/3"></div>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                  33% Sold
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Daily Discover Section Header */}
      <div className="sticky top-[100px] z-40 bg-background-light pt-2 pb-4">
        <div className="bg-white border-b-4 border-primary rounded-t-sm p-4 flex justify-center">
          <h2 className="text-primary font-bold uppercase tracking-wider">
            Daily Discover
          </h2>
        </div>
      </div>
      {/* Daily Discover Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {/* Product Card 1 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col group">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Latest flagship smartphone in high quality"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlqnZVzMhQzowB3YS-waGbXqRPc5-FUA9tzvevWJ9yq8N2GyXPEFFiHIGCdxON4A0EoYAdEpXe74EZmukvEj1eUlFszCKwbC1TEUIyqvnfVzxCbJYwLHI31PqDk27pneGo9tSm-TfgCFmWySnUmDEtfbWQy7q9B5CDh3gcJ9pNEX0yQNIpIeE1WSfBwbZwH970Hz_duDvL2uF5l2a9ALPxC1wKUR0IIyHiw3__wZLRSBNoOnKmXOLax1yYBg9fxVM0IgTpSX7qY4MW"
            />
            <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
              <span className="text-primary font-bold">10%</span>
              <span className="text-white text-[9px] font-bold">OFF</span>
            </div>
            <div className="absolute top-0 left-0 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 uppercase">
              Mall
            </div>
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Smart Phone S24 Ultra - Titanium Gray with 512GB Storage
            </h3>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-red-50 text-red-600 border border-red-600 text-[10px] px-1 rounded-sm">
                Free Gift
              </span>
              <span className="bg-primary text-white text-[10px] px-1 rounded-sm">
                Preferred
              </span>
            </div>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">
                ₫28.990.000
              </span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.9</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 1.2k</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              TP. Hồ Chí Minh
            </div>
          </div>
        </div>
        {/* Product Card 2 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Stylish casual denim jacket for men"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTyDzVTdXmre1XBSaSBuORPU1T6A6-Eg3PC5stSE31mEVC3nzHk04uxAvW1NZQCNLDbXmocVDjUY11_hbyydwsmkjjLmhxd8UlZCRCwUTwwLlOEdBq3d1KKd_uU17QtakkPloLUdcSs3llg4HZluT-zPI89NEH4Mw7YLN4xCgOjpE7WKdpNTpFYhFhjgU6dS3iL9sKTVKQxX7zamGG4eKufsidcKr0VvgcWWmfwMZ9lNJOgVWe0FJEAD1AX89iAcnC3-XwFITcJv3C"
            />
            <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
              <span className="text-primary font-bold">45%</span>
              <span className="text-white text-[9px] font-bold">OFF</span>
            </div>
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Men&apos;s Premium Denim Jacket - Autumn Collection 2024
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫385.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">5.0</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 452</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              Hà Nội
            </div>
          </div>
        </div>
        {/* Product Card 3 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Classic black frame sunglasses designer style"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT97HmY-6Qa8pYOh89f9PNyxBOgIHXPvDlLxgcIfgSzqEVNOrgKqq6G2ZZOPTi8LA19Fn4k_b8e_imWTVOADY4_ANljbPJ3Dfid5OaOFiXJ5WedHjrHmV6jDm8yMPtyZwX2UYAbDSWD3mTeqY8yCru4o6rn9wYBALZsXALCf6XDAlaeDFPcfkHCPF3Qd-LOm8dwMOkDSfdjDCEKW-oFi8Kx91gI7Bspu37WNklZ66R5eKeCiDOr9ZrOb5AdBm4U3BFBL_RE5cXFumk"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Luxury Polarized Sunglasses - UV400 Protection
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫159.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.8</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 8.5k</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              Đà Nẵng
            </div>
          </div>
        </div>
        {/* Product Card 4 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Organic face serum for glowing skin"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLqhncu5lWO_5q9cEPBzOLPP0dEOC1dZRWHyeu79FnTaj-sz0qbHsMYeDmbZVXhQuIsm0BVHvtrSMRdrwErdOx8imFS85miJsnMgvH_5cyfPhZw_aX_WleygD9mYbIgsZSCW8EWSIPtvOGIpOx-nI6B3_hZwaNQVKOFmi7HxUBoEzFQ5bLPKmpLt37-NGFGcJRTI9fOxSelfkis-kZZmNn9joPLvh2G9p0122ECbYtOB1v1B8Kccwgu_7fFiCz9osddhnImz22s5zD"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Skin Revitalizing Serum with Vitamin C &amp; E
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫420.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.9</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 2.1k</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              TP. Hồ Chí Minh
            </div>
          </div>
        </div>
        {/* Product Card 5 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Minimalist grey sports shoes athletic wear"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0jeAvE0HroBoaouy5vOsNIvd_nlU0JWOuJO-C1ACeiQggjt6dCY_aUPV4iX0T2PrHzfwRNAVqpLuJmd2IFhZEzGUQ2K8g7H_OYRe3rX2qYOhU4NbkhN0GDocyc24shV8YJODAnfqPcdjrFytXrJ2fpcqzrzfLgWtcesPLkGR9Wpro3DyHeObiCSPRrn8zV1s3GoOCVXgeZfXwUgQpo9Cx7vQl56iS9HBzI5EnS8pp3hmOHAW08ToqJPE7shYzxZPwDYq24dIF2A-b"
            />
            <div className="absolute top-0 right-0 bg-yellow-400 text-xs px-2 py-1 flex flex-col items-center">
              <span className="text-primary font-bold">20%</span>
              <span className="text-white text-[9px] font-bold">OFF</span>
            </div>
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Ultralight Performance Running Shoes - Pro Edition
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫950.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.7</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 158</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              Bình Dương
            </div>
          </div>
        </div>
        {/* Product Card 6 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Elegant blue high heel shoes"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAicX05RUKcZk3P-4_nn6DOzSDcr9jGW7nqgvkyMV0ZrPX9Q49Uo99ry_w5ZuGfPPHbbJVWt4wvmvC6OHafmMM_p5gTNMRfdvhnBVyqryjl1nboq-3V0IFi3hvSSlikfObhykQDwugJQGiw1HRvhGTDjMUJo7mmiQEEyqNY85efNzMLyiwqawaXmzElknNaW_PB4GZZTZ-WJqP6i0lZU0mont0MfZPe1c9xmovttbzr0dwQ3_ZnZR0Pp9eXQypeqhsZyFF6lOkHSurW"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Heirloom Velvet Pump Heels - Midnight Blue
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">
                ₫1.150.000
              </span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">5.0</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 89</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              TP. Hồ Chí Minh
            </div>
          </div>
        </div>
        {/* Repeated Grid for visual depth */}
        {/* Product Card 7 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col group">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Smart home voice assistant speaker"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZHZlbUg2W8AJ4LxFcvxupV5aKfVgZoda684KOp02mqG6KYPSmnXgHPfn4LIBsK7r_-a1u3ClfPVlmHLB7XlpiM_i704AeZ201CH-dBeONvg0kSpfJAIKtUfeBCSfqc6AVSdiRUWlqHhDswV8MzEKzcvEDpPvinvHSlbj-4fwWY1EwAif5LTBK07niv3CJlpi65q-zVXqgj_yKzqVjLiUIhOkMO4PnGcVccQEMS7MuklSW1F-wzDRFmxQV3kkrGDnjWf7UtJtpzFiY"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Acoustic Smart Speaker with Voice Assistant
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">
                ₫2.450.000
              </span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.9</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 521</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              Hà Nội
            </div>
          </div>
        </div>
        {/* Product Card 8 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col group">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Handcrafted leather journal notebook"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlDKLIxZXtKTq-Mo-rzXlcbVR74WAgcVZNfAq7DLzyrGKsfBKclXA2czzTKduOxQk99A5ZeLJtmvPNych6YYFj9Gu74I35JjnDJ0fNauvs1uV8km5PaN5eivUT9xIkCcCEkoCZlWgplv0WzuD_qO0qnF448Uoi8HRSuTtP7BSeQtKWwmd8aXVIn26Hcri3rvyVQbjfMHggijTCq4LUc0OR9eJc9god8JOLw2_ketfi2f242Oq5cWXuxYwaF5X5GAxZ3fYz12kpg9jw"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Vintage Genuine Leather Travel Journal
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫280.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.6</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 3.4k</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">Huế</div>
          </div>
        </div>
        {/* Product Card 9 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col group">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Classic brown leather watch"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRvonTsag9OTFn7nfcywKlnwHgW25NtIJGEV2xX8PdKqhvbvD3iTgHAisY0ssZhv0HQSsWCwvuz0DlnK8v3slocWZ3W0Pir4PdFoNNariQK52_ykPKLvaa2Uv9EO2UTuSUXk0-mgUQnbZ85fFCnEATanQtLR3y1AmsHJVg7L1HUfh9vts39GQBRxA-an7aXPIGk0ByDJHiSTDyKXEgCnoculH1r6uimSDrkIjtiQ6pz1WJslClpfjZnketJKEpi1kXkfJQabeEMt6V"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Men&apos;s Classic Analog Watch with Leather Strap
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">
                ₫1.200.000
              </span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.9</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 1.1k</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              Cần Thơ
            </div>
          </div>
        </div>
        {/* Product Card 10 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col group">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Home gym equipment dumbbells"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9QwzhN3GdVxHMkkKXxV6fmgavz48uw7b9tUf7ETej8csG17Rb8xr2U_lZXQYzmADNhEdW91KR4uBAZUGZfxADVbtE79S-5M9gCnuaW_KlVmL_ZqHvOMXYG4PQuZ4ovYLVj0s1m3MaBovtxAtvuUSXT5iEChctlQXOFgL4c5jFJRHGY9rTkUZEt0qSK3T6lyZzo1cOEZMsEQNjHG6o6q-H6jhMLoRM16tuXycNHZzXF6ZyyLjmX1Hko6W0YOLn2IkADQdwWDKSjXeb"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Adjustable Cast Iron Dumbbells Set - 20kg
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫850.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.5</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 965</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              TP. Hồ Chí Minh
            </div>
          </div>
        </div>
        {/* Product Card 11 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col group">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Moisturizing skin care products set"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADJBZgk3HS8-czo783U5km7ldz7nAMqe4WqczrmKBheOHF7Xr2WtdnaSqwYCCjtA_3zdb0pmWr_jvxfPcA_nroDgkaYWoh2VIYYgoVIeHqHPWyuTpvAeBrSzBXP4LiHSZkLdypVJDm1JMliMMsYF19DqdRtZRhVduXg16he6IUROzlyXMKIxEtzJ3pvjIQRS-kyp7WAvGnYggPJQ6nCEw6hITqCHQVSEHgs6oc1OFGi4WxjFjDoMDs0pLFT5vgir-egwTdrksk8jIQ"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Hydration Kit - 3 Step Skin Care Routine
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫680.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">5.0</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 3k</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              Đồng Nai
            </div>
          </div>
        </div>
        {/* Product Card 12 */}
        <div className="bg-white rounded-sm shopee-shadow product-card transition-all cursor-pointer flex flex-col group">
          <div className="relative aspect-square">
            <img
              className="w-full h-full object-cover"
              data-alt="Blue denim jeans for men slim fit"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFM892GqX4GWTXUMS1O9RuYe20R2H22ToKph6lGr9YnnQiPNijZ38btVrZAXumoq_EUZ7ZBN89BLUBsDUIyXgnuVVh1XK6gxUhifyIlL5PfsEDTTjaVi7nipgdA6AjN-G242QcDXU_zjrH73cFP6GiVUBL63bkvGa4bBoPxUoXTxAXoYfA4mKY3WdkeIJyJXobom2k41nVli_NeRX_hcnPyNxDLx66rwQxPkDISpdPTZgtmS-M87p0scNBmmYw3AwVgygT_kVDVaXJ"
            />
          </div>
          <div className="p-2 flex flex-col flex-grow">
            <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 min-h-[32px]">
              Men&apos;s Slim Fit Stretch Denim Jeans
            </h3>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-primary text-lg font-medium">₫450.000</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <div className="flex items-center">
                <i className="material-icons text-yellow-400 text-xs">star</i>
                <span className="text-[10px] text-gray-500 ml-0.5">4.8</span>
              </div>
              <span className="text-[10px] text-gray-500">Sold 1.2k</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 text-right">
              Hải Phòng
            </div>
          </div>
        </div>
      </section>
      {/* Load More Button */}
      <div className="flex justify-center py-10">
        <button className="bg-white border border-gray-200 text-gray-600 px-20 py-3 rounded-sm hover:bg-gray-50 transition-colors shadow-sm uppercase text-sm font-medium">
          See More
        </button>
      </div>
    </main>
  );
}
