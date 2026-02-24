import Head from 'next/head'
import { Check, MessageSquare, Camera, FileSpreadsheet } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Head>
        <title>ByggKvitton - Kvittokollen i WhatsApp</title>
        <meta name="description" content="Fota kvittot. Skicka på WhatsApp. Klart." />
      </Head>

      {/* Hero Section */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">ByggKvitton</div>
          <a href="#waitlist" className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition">
            Kom igång
          </a>
        </div>
      </header>

      <main>
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
            Sluta tappa bort kvitton. <br/>
            <span className="text-blue-600">Allt sköts i WhatsApp.</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
            Ingen ny app att ladda ner. Inga inloggningar som krånglar. 
            Fota byggkvittot, skicka till oss, och vi lägger in det snyggt i din Excel eller Fortnox.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-green-600 transition shadow-lg">
              <MessageSquare className="w-6 h-6" />
              Testa demon (Gratis)
            </button>
            <button className="flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-300 px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-50 transition">
              Hur funkar det?
            </button>
          </div>
        </div>

        {/* How it works */}
        <div className="bg-white py-16 border-y border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Så enkelt är det</h2>
            <div className="grid md:grid-cols-3 gap-8">
              
              {/* Step 1 */}
              <div className="p-6 bg-gray-50 rounded-xl text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">1. Fota</h3>
                <p className="text-gray-600">Du står på Beijer. Du köper gips. Du tar en bild på kvittot direkt i kassan.</p>
              </div>

              {/* Step 2 */}
              <div className="p-6 bg-gray-50 rounded-xl text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Skicka</h3>
                <p className="text-gray-600">Skicka bilden till vårt WhatsApp-nummer. Precis som du skickar till polarna.</p>
              </div>

              {/* Step 3 */}
              <div className="p-6 bg-gray-50 rounded-xl text-center">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileSpreadsheet className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Klart!</h3>
                <p className="text-gray-600">Vår AI läser av datum, belopp och inköpsställe. Allt hamnar i din Excel/Bokföring.</p>
              </div>

            </div>
          </div>
        </div>

        {/* Features / Trust */}
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold mb-8">Varför hantverkare älskar ByggKvitton</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
              <p>Momsen blir rätt varje gång.</p>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
              <p>Slipp skrynkliga papper i instrumentbrädan.</p>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
              <p>Funkar med svenska kvitton (Å, Ä, Ö).</p>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
              <p>Kostnadseffektivt (från 99kr/mån).</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p>&copy; 2024 ByggKvitton AB. Byggt i Sverige 🇸🇪</p>
      </footer>
    </div>
  )
}
