const Header = ({ title }: { title: string }) => {
  return (
    <h1 className="font-hanken font-bold text-3xl md:text-5xl text-heading text-center py-2">
      {title}
    </h1>
  );
};

export default Header;
