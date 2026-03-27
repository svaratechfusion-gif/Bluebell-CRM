import { Phone, MessageCircle, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { COMPANY } from '@/data/constants'

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
      <div className="grid grid-cols-3 h-[60px]">
        <a
          href={`tel:${COMPANY.phone1.replace(/\s/g, '')}`}
          className="flex flex-col items-center justify-center gap-1 text-accent hover:bg-blue-50 transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[11px] font-medium">Call Now</span>
        </a>
        <a
          href={COMPANY.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-[#25D366] hover:bg-green-50 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[11px] font-medium">WhatsApp</span>
        </a>
        <Link
          to="/get-quote"
          className="flex flex-col items-center justify-center gap-1 text-white bg-accent hover:bg-blue-700 transition-colors"
        >
          <FileText className="w-5 h-5" />
          <span className="text-[11px] font-medium">Get Quote</span>
        </Link>
      </div>
    </div>
  )
}
