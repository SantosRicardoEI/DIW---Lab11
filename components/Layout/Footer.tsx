import Image from 'next/image'

export default function Footer() {
    return (
        <footer className="grid grid-cols-3 items-center bg-footer w-full p-4 shrink-0">

            <Image className="brightness-0 invert" src="/deisi.png" alt="DEISI" width={50} height={50} />

            <p className="text-center">
                Ricardo Santos - 2026
            </p>

            <div />

        </footer>
    )
}