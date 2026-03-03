import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';

const NotFound: React.FC = () => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6 py-24 bg-background">
            <div className="max-w-2xl w-full text-center">
                {/* Visual Element */}
                <div className="relative mb-12">
                    <span className="text-[150px] md:text-[200px] font-serif font-bold text-accent/5 select-none leading-none">
                        404
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
                            Página não encontrada
                        </h1>
                    </div>
                </div>

                <p className="text-lg text-gray-600 mb-12 leading-relaxed max-w-md mx-auto">
                    Ops! Parece que o caminho que você tentou acessar não existe ou foi movido.
                    Que tal voltar para o início ou nos acompanhar no Instagram?
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to="/">
                        <Button variant="primary" className="flex items-center gap-2 px-8 py-4">
                            <Home size={18} />
                            Voltar ao Início
                        </Button>
                    </Link>

                    <a
                        href="https://www.instagram.com/psicobrunamagalhaes"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Button variant="secondary" className="flex items-center gap-2 px-8 py-4">
                            <Instagram size={18} />
                            Seguir no Instagram
                        </Button>
                    </a>
                </div>

                <div className="mt-16">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors group"
                    >
                        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                        Explorar o site
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
