export default function FooterPge() {
  return (
    <footer className="bg-white border-t-4 border-primary mt-12 py-10 px-4 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        <div>
          <h4 className="font-bold text-xs text-gray-700 uppercase mb-4">
            Customer Service
          </h4>
          <ul className="text-xs text-gray-500 space-y-2">
            <li>
              <a className="hover:text-primary" href="#">
                Help Centre
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Shopee Blog
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Shopee Mall
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                How To Buy
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Payment
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs text-gray-700 uppercase mb-4">
            About Shopee
          </h4>
          <ul className="text-xs text-gray-500 space-y-2">
            <li>
              <a className="hover:text-primary" href="#">
                About Us
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Shopee Careers
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Shopee Policies
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Shopee Mall
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs text-gray-700 uppercase mb-4">
            Payment
          </h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white shopee-shadow p-1 h-8 rounded flex items-center justify-center border border-gray-100">
              <i className="material-icons text-blue-600 text-xl">
                credit_card
              </i>
            </div>
            <div className="bg-white shopee-shadow p-1 h-8 rounded flex items-center justify-center border border-gray-100">
              <i className="material-icons text-primary text-xl">
                account_balance_wallet
              </i>
            </div>
            <div className="bg-white shopee-shadow p-1 h-8 rounded flex items-center justify-center border border-gray-100">
              <i className="material-icons text-green-600 text-xl">payments</i>
            </div>
          </div>
          <h4 className="font-bold text-xs text-gray-700 uppercase mb-4 mt-6">
            Logistics
          </h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white shopee-shadow p-1 h-8 rounded flex items-center justify-center border border-gray-100">
              <i className="material-icons text-orange-600 text-xl">
                local_shipping
              </i>
            </div>
            <div className="bg-white shopee-shadow p-1 h-8 rounded flex items-center justify-center border border-gray-100">
              <i className="material-icons text-gray-400 text-xl">speed</i>
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-xs text-gray-700 uppercase mb-4">
            Follow Us
          </h4>
          <ul className="text-xs text-gray-500 space-y-2">
            <li className="flex items-center gap-2">
              <i className="material-icons text-[16px]">facebook</i> Facebook
            </li>
            <li className="flex items-center gap-2">
              <i className="material-icons text-[16px]">camera_alt</i> Instagram
            </li>
            <li className="flex items-center gap-2">
              <i className="material-icons text-[16px]">video_library</i> TikTok
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs text-gray-700 uppercase mb-4">
            Shopee App Download
          </h4>
          <div className="flex gap-4">
            <div className="w-20 h-20 bg-white border border-gray-200 p-1">
              <img
                className="w-full h-full object-cover"
                data-alt="Mobile app QR code for download"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhSsdL-69cWYaoNYZSySOkfcmlq6j9ixT23dNWsd6_GBUhb18K2TPjkmdUNaQav4ltb_Qv4uNUrKJgI398O8UessNeicnfMhbkaUfjw5r8OFPH-Zu4CfOiwbWCGeIISHTbqQuV3F_owv1slWPtjv4CllS37XRiFVmsvgsWj-mlzsbdn1L0qraNYs9Ty2ZphZIk-vWra_8O-QBTBBFfJkmSUsRDVWXXBpaqSdRu93HrSr2H38Q9mLyHHKKPeEN6rNoDCECbIGfuU3UK"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="bg-black text-white px-2 py-1 rounded-sm text-[8px] flex items-center gap-1">
                <i className="material-icons text-xs">apple</i> App Store
              </div>
              <div className="bg-black text-white px-2 py-1 rounded-sm text-[8px] flex items-center gap-1">
                <i className="material-icons text-xs">play_arrow</i> Google Play
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xs text-gray-400">
          © 2024 Shopee. All Rights Reserved.
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-gray-400 justify-center">
          <span>Country &amp; Region:</span>
          <a className="border-r border-gray-200 pr-4" href="#">
            Singapore
          </a>
          <a className="border-r border-gray-200 pr-4" href="#">
            Indonesia
          </a>
          <a className="border-r border-gray-200 pr-4" href="#">
            Taiwan
          </a>
          <a className="border-r border-gray-200 pr-4" href="#">
            Thailand
          </a>
          <a className="border-r border-gray-200 pr-4" href="#">
            Malaysia
          </a>
          <a className="font-bold text-gray-600" href="#">
            Vietnam
          </a>
        </div>
      </div>
    </footer>
  );
}
