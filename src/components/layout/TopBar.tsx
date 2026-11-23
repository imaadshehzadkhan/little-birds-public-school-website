"use client";
import { Globe, Share2, MessageCircle, Play, MapPin, Mail, Phone } from "lucide-react";
import { schoolInfo } from "@/lib/data";
import Link from "next/link";

export default function TopBar() {
  return (
    <div className="hidden md:block bg-primary-950 text-white py-2.5 text-sm border-b border-primary-800">
      <div className="container-max flex items-center justify-between px-4 md:px-8 lg:px-16">
        {/* Left – address + contact */}
        <div className="flex items-center gap-5 text-blue-200">
          <span className="flex items-center gap-1.5">
            <MapPin size={13} className="text-gold-400 flex-shrink-0" />
            {schoolInfo.address}
          </span>
          <span className="flex items-center gap-1.5">
            <Mail size={13} className="text-gold-400 flex-shrink-0" />
            {schoolInfo.email}
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={13} className="text-gold-400 flex-shrink-0" />
            {schoolInfo.phone}
          </span>
        </div>

        {/* Right – social + auth */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {[
              { Icon: Globe,          href: schoolInfo.socials.facebook,  label: "Facebook"  },
              { Icon: Share2,         href: schoolInfo.socials.twitter,   label: "Twitter"   },
              { Icon: MessageCircle,  href: schoolInfo.socials.instagram, label: "Instagram" },
              { Icon: Play,           href: schoolInfo.socials.youtube,   label: "YouTube"   },
            ].map(({ Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-primary-800 text-blue-300 hover:bg-gold-500 hover:text-white transition-all duration-200"
              >
                <Icon size={13} />
              </Link>
            ))}
          </div>
          <div className="w-px h-4 bg-primary-700" />
          <Link
            href="#"
            className="text-blue-200 hover:text-gold-400 transition-colors font-medium"
          >
            Login
          </Link>
          <Link
            href="#"
            className="px-3 py-1 bg-gold-500 hover:bg-gold-400 text-white text-xs font-semibold rounded-md transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
