"use client";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full h-screen bg-white">
      <div>{children}</div>
    </div>
  );
};

export default Layout;
