function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background/80">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-20 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <span>© {new Date().getFullYear()} RV Technology Pvt. Ltd. All rights reserved.</span>
        <span className="text-gray-500">
          Engineering Digital Excellence across Software, Healthcare, Marketing & Talent.
        </span>
      </div>
    </footer>
  );
}

export default Footer;

