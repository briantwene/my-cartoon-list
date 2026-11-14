import { ImageOff } from 'lucide-react'


function PosterPlaceholder() {
  return (
    <div className='bg-brand-surface w-full h-full flex flex-col items-center justify-center gap-3'>
        <ImageOff size={36} className="text-brand-primary"/>
        <span className='text-sm text-brand-muted'>
            No poster available
        </span>
    </div>
  )
}

export default PosterPlaceholder