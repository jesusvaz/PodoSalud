import React from 'react'

const Footer = () => {
    return (
        <div>
            <footer className="w-full border-t bg-neutral-900 text-neutral-400 py-6">
                <div className="max-w-6xl mx-auto text-center text-sm tracking-wide">
                    © {new Date().getFullYear()} PodoSalud todos los derechos reservados
                </div>
            </footer>
        </div>
    )
}

export default Footer