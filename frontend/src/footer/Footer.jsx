
import { FaYoutube, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

import MCA_logo from "../assets/mca_logo_1.svg"
import bisag from "../assets/bisag_logo.webp"
import google_play_btn from "../assets/google_play_btn.png"
import qr_code  from "../assets/play-store-qr-code.png"

export default function Footer() {
  return (
    <footer className="bg-[#0a325a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Left logos */}
        <div className="flex flex-col space-y-4">
          <div className="flex space-x-4">
            <img src={MCA_logo} alt="MCA" width={120} height={80} />
            <img src={bisag} alt="BISAG-N" width={120} height={80} className="bg-white p-1 rounded-md" />
          </div>
          <div>
            <h4 className="font-semibold mb-3">Social Media</h4>
            <div className="flex space-x-4 text-3xl">
              <a href="#"><FaYoutube className="text-red-600 hover:scale-110 transition" /></a>
              <a href="#"><FaInstagram className="text-pink-500 hover:scale-110 transition" /></a>
              <a href="#"><FaLinkedin className="text-blue-500 hover:scale-110 transition" /></a>
              <a href="#"><FaXTwitter className="hover:scale-110 transition" /></a>
            </div>
          </div>
        </div>

        {/* Get to Know */}
        <div>
          <h4 className="font-semibold mb-3">Get to Know</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#">Partner Companies</a></li>
            <li><a href="#">Guidelines</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Manuals</a></li>
            <li><a href="#">Videos</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
          <div className="mt-6">
            <h4 className="font-semibold mb-3">Download Mobile App</h4>
            <p className="text-sm mb-3">
              Click the button below to download the app or scan the QR code with your phone.
            </p>
            <div className="flex items-center space-x-4">
              <img src={google_play_btn} alt="Google Play" width={140} height={60}  className="rounded-md"/>
              <img src={qr_code} alt="QR Code" width={60} height={60} />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-3">Contact Us</h4>
          <p className="text-sm mb-3">
            A Wing, 5th Floor, Shastri Bhawan, Dr Rajendra Prasad Rd, New Delhi-110001
          </p>
          <p className="text-sm mb-3">📧 pminternship[at]mca.gov.in</p>
          <p className="text-sm mb-3">📞 1800 11 6090</p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col space-y-4">
          <p className="text-sm">Build Version: 1756988512377</p>
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg px-4 py-2 text-center">
            <span className="text-black font-bold text-xl">4,14,04,264</span>
            <span className="ml-2 text-xs">Total Visitors</span>
          </div>
          <p className="text-sm">
            This site is owned by <span className="font-bold">Ministry of Corporate Affairs</span>.
          </p>
          <p className="text-xs">
            © 2024 <span className="font-bold">PM-INTERNSHIP</span>, All Rights Reserved. <br />
            Technical collaboration with <a href="#" className="underline">BISAG-N</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
