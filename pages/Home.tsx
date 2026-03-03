import React from 'react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { FAQ } from '../components/FAQ';
import { Location } from '../components/Location';

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <About />
            <Services />
            <FAQ />
            <Location />
        </>
    );
};

export default Home;
