import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
export default function HeaderPage() {
  return (
    <header className="bg-primary text-white py-4 px-4 md:px-20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center gap-10">
        {/* Logo  */}
        <div className="shrink-0 flex items-center gap-2">
          <ShoppingBagIcon sx={{ fontSize: 36 }} />
          <span className="text-2xl font-bold tracking-tight">Shopee</span>
        </div>
        {/* Search Bar  */}
        <div className="grow">
          <div className="bg-white rounded-sm p-1 flex items-center">
            <input
              className="grow border-none focus:ring-0 text-gray-700 text-sm px-4"
              placeholder="Sign up and get a voucher for your first order"
              type="text"
            />
            <button className="bg-primary px-6 py-2 rounded-sm hover:opacity-60 transition-opacity">
              <SearchIcon sx={{ fontSize: 24 }} className="text-white" />
            </button>
          </div>
          <div className="flex gap-3 mt-1.5 text-xs">
            <a className="hover:text-white/80" href="#">
              iPhone 15 Pro
            </a>
            <a className="hover:text-white/80" href="#">
              Sneakers
            </a>
            <a className="hover:text-white/80" href="#">
              Backpack
            </a>
            <a className="hover:text-white/80" href="#">
              Lipstick
            </a>
            <a className="hover:text-white/80" href="#">
              Face Mask
            </a>
            <a className="hover:text-white/80" href="#">
              Sunscreen
            </a>
          </div>
        </div>
        {/* Cart  */}
        <div className="relative cursor-pointer group">
          <ShoppingCartIcon sx={{ fontSize: 36 }} />
          <span className="absolute -top-1 -right-2 bg-white text-primary text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-primary">
            12
          </span>
        </div>
      </div>
    </header>
  );
}
