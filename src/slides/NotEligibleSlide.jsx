import React from "react";

export function NotEligibleSlide({ reason, userType }) {
    const isJudge = userType === 'judge';
    // Define content based on the error reason
    let content = {
        title: "UH OH.",
        subtitle: "Something went wrong."
    };

    switch (reason) {
        case "not-found":
            content = {
                title: "GHOSTED?",
                subtitle: isJudge
                    ? "We couldn't find that judge code in our records. Double-check your spelling or try another one."
                    : "We couldn't find that email in our records. Double-check your spelling or try another one."
            };
            break;
        case "not-enough-tournaments":
            content = {
                title: "TOO SOON.",
                subtitle: "You need to have debated in at least 2 tournaments to generate a Wrapped. Come back after your next one!"
            };
            break;
        case "not-enough-rounds":
            content = {
                title: "WARMING UP.",
                subtitle: "You need at least 5 rounds on the record to generate a Wrapped. Keep debating!"
            };
            break;
        default:
            break;
    }

    return (
        <div className="app-root app-gradient" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="slide-inner slide-center" style={{ justifyContent: 'center', padding: '2rem', width: '100%' }}>

                {/* 1. BIG WHITE TEXT (Responsive Fix) */}
                <div className="rise-up delay-1" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                    <h1 className="activity-circuit-text" style={{
                        /* SUCCESSFUL FORMULA FROM PREVIOUS SLIDES */
                        fontSize: 'clamp(3rem, 15vw, 6rem)',
                        lineHeight: 1,
                        marginBottom: '1.5rem',
                        textAlign: 'center',

                        /* Force container constraints */
                        width: '100%',
                        maxWidth: '100%',

                        /* The "Break" Logic */
                        whiteSpace: 'normal',
                        overflowWrap: 'break-word',
                        wordWrap: 'break-word',
                        hyphens: 'auto'
                    }}>
                        {content.title}
                    </h1>
                </div>

                {/* 2. SMALLER TEXT UNDER (Rising) */}
                <div className="rise-up delay-2" style={{ width: '100%' }}>
                    <p className="slide-subtitle" style={{
                        fontSize: 'clamp(1rem, 4vw, 1.3rem)',
                        opacity: 0.8,
                        maxWidth: '500px',
                        margin: '0 auto',
                        lineHeight: 1.5,
                        textAlign: 'center'
                    }}>
                        {content.subtitle}
                    </p>
                </div>

                {/* 3. TRY AGAIN BUTTON */}
                <div className="rise-up delay-3" style={{ marginTop: '3rem', textAlign: 'center', width: '100%' }}>
                    <button
                        className="secondary-button"
                        onClick={() => window.location.reload()}
                    >
                        Try Another {isJudge ? 'Code' : 'Email'}
                    </button>
                </div>

                {/* 4. CONTACT US LINK */}
                <div className="rise-up delay-4" style={{ marginTop: '2rem', textAlign: 'center', width: '100%' }}>
                    <p style={{ fontSize: 'clamp(0.9rem, 3vw, 1.1rem)', opacity: 0.7, margin: 0 }}>
                        If you believe there is a mistake,{' '}
                        <a 
                            href="https://forms.gle/6kFCMBtMMQVFjfch7"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ 
                                color: 'inherit', 
                                textDecoration: 'underline',
                                cursor: 'pointer'
                            }}
                        >
                            contact us
                        </a>
                    </p>
                </div>

            </div>
        </div>
    );
}