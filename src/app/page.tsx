import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 p-6">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Green Garden</h1>
        <p className="text-green-700">Your Gardening Partner</p>
      </header>

      {/* Hero Image */}
      <div className="w-full max-w-3xl h-72 relative mx-auto rounded-lg overflow-hidden shadow-lg mb-8">
        {/* اپنی تصویر public فولڈر میں garden.jpg کے نام سے رکھیں */}
        <Image
          src="/dua-garden.jpeg"
          alt="Garden"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Sections */}
      <section className="max-w-3xl mx-auto space-y-12">
        {/* Home */}
        <div id="home" className="text-center">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">Welcome to Green Garden</h2>
          <p className="text-green-700">
            We provide the best plants and gardening services to make your garden flourish.
          </p>
        </div>

        {/* About */}
        <div id="about" className="text-center">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">About Us</h2>
          <p className="text-green-700">
            Green Garden is dedicated to helping you create and maintain a beautiful garden. 
            We love plants and nature!
          </p>
        </div>

        {/* Contact */}
        <div id="contact" className="text-center">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">Contact Us</h2>
          <p className="text-green-700">Email: info@greengarden.com</p>
          <p className="text-green-700">Phone: +92 300 1234567</p>
        </div>
      </section>
    </main>
  );
}
