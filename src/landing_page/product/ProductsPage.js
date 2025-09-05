import React from 'react';
import Navbar from '../Navbar';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';
import Footer from '../Footer';
import kite from '../../images/kite.png';
import coin from '../../images/coin.png';
import varsity from '../../images/varsity.png';
import console from '../../images/console.png';
import landing from '../../images/landing.svg';
function ProductsPage() {
    return ( 
        <>
            <Hero />
            <LeftSection 
                imageURL={kite}
                productName="kite"
                productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
                tryDemo=""
                learnMore=""
                googleplay=""
                appStore=""
            />
            <RightSection 
            imageURL={landing}
                productName="Kite Connect API"
                productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
    
                learnMore="" />
            <LeftSection 
                imageURL={coin}
                productName="coin"
                productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
                tryDemo=""
                learnMore=""
                googleplay=""
                appStore=""
            />
            <RightSection 
             imageURL={console}
                productName="console"
                productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
    
                learnMore="" />
                
            <LeftSection 
                imageURL={varsity}
                productName="Varsity mobile"
                productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
                tryDemo=""
                learnMore=""
                googleplay=""
                appStore=""
            />
            <p>Want to know more about our technology stack? Check out the Zerodha.tech blog.</p>
            <Universe />
        </>
    );
}

export default ProductsPage;
