import React, { useState, useEffect } from 'react';
import './AdBanner.css';

const AdBanner = ({ banners, autoPlayInterval = 5000 }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!isPaused && banners.length > 1) {
            const interval = setInterval(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
            }, autoPlayInterval);

            return () => clearInterval(interval);
        }
    }, [isPaused, banners.length, autoPlayInterval]);

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    const goToPrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? banners.length - 1 : prevIndex - 1
        );
    };

    const goToNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    };

    if (!banners || banners.length === 0) return null;

    return (
        <div
            className="ad-banner"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="banner-container">
                <div
                    className="banner-track"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {banners.map((banner, index) => (
                        <div key={index} className="banner-slide">
                            <a
                                href={banner.link || '#'}
                                className="banner-link"
                                style={{ backgroundColor: banner.bgColor || '#f0f0f0' }}
                            >
                                {banner.image && (
                                    <img
                                        src={banner.image}
                                        alt={banner.alt || 'Banner publicitario'}
                                        className="banner-image"
                                    />
                                )}
                                {banner.text && (
                                    <div className="banner-text">
                                        <span>{banner.text}</span>
                                    </div>
                                )}
                            </a>
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                {banners.length > 1 && (
                    <>
                        <button
                            className="banner-nav banner-nav-prev"
                            onClick={goToPrevious}
                            aria-label="Banner anterior"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="15 18 9 12 15 6"></polyline>
                            </svg>
                        </button>
                        <button
                            className="banner-nav banner-nav-next"
                            onClick={goToNext}
                            aria-label="Siguiente banner"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>
                    </>
                )}

                {/* Dots Indicator */}
                {banners.length > 1 && (
                    <div className="banner-dots">
                        {banners.map((_, index) => (
                            <button
                                key={index}
                                className={`banner-dot ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}
                                aria-label={`Ir al banner ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdBanner;
