export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/10 text-center">
      <p className="text-foreground/50 text-sm">
        © {new Date().getFullYear()} Vignesh M. All rights reserved.
      </p>
    </footer>
  );
}
