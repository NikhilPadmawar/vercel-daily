async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="border-t py-6 text-center text-sm text-gray-500">
      © <Year /> Vercel Daily. All rights reserved.
    </footer>
  );
}