export default function NavPage() {
  return (
    <nav className="bg-primary text-white text-xs py-2 px-4 md:px-20 flex justify-between items-center border-b border-white/10">
      <div className="flex gap-4 items-center">
        <a className="hover:text-white/80" href="#">
          Seller Centre
        </a>
        <div className="w-px h-3 bg-white/30"></div>
        <a className="hover:text-white/80" href="#">
          Download
        </a>
        <div className="w-px h-3 bg-white/30"></div>
        <div className="flex items-center gap-2">
          <span>Follow us on</span>
          <i className="material-icons text-[16px]">facebook</i>
          <i className="material-icons text-[16px]">camera_alt</i>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <a className="flex items-center gap-1 hover:text-white/80" href="#">
          <i className="material-icons text-[16px]">notifications</i>{" "}
          Notifications
        </a>
        <a className="flex items-center gap-1 hover:text-white/80" href="#">
          <i className="material-icons text-[16px]">help_outline</i> Help
        </a>
        <a className="font-bold hover:text-white/80" href="#">
          Register
        </a>
        <div className="w-px h-3 bg-white/30"></div>
        <a className="font-bold hover:text-white/80" href="#">
          Login
        </a>
      </div>
    </nav>
  );
}
