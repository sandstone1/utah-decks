


// import in the Font Awesome calendar check icon
import { FaRegCalendarCheck } from "react-icons/fa6";
// import in our stylesheet
import styles from './recent-work-v4.module.scss';



export default function RecentWorkComponent() {

    // ==============================
    // component state
    // ==============================

    // remember this initial state can be updated by using client side data fetching as
    // needed

    // remember we don't need to set component level state in order to see the data in the
    // page source; however, it makes sense to set component level state if we will use
    // client side data fetching to update the data as needed

    // ==============================
    // zustand state
    // ==============================

    // ==============================
    // destructure props
    // ==============================

    // ==============================
    // define variables
    // ==============================

    // ==============================
    // useRef();
    // ==============================

    // use the useRef(); hook to create a reference to a DOM element(s)

    // ==============================
    // useSession();
    // ==============================

    // ==============================
    // initialize the context
    // ==============================

    // ==============================
    // useEffect();
    // ==============================

    // ==============================
    // useLoader();
    // ==============================

    // ==============================
    // useFrame();
    // ==============================

    // ==============================
    // functions
    // ==============================


    return (

        // ==============================
        // container
        // ==============================

        <div 
            className={ styles.recentWorkContainer }
            id="recent-work"
        >

            {
                /*
                    // ==============================
                    // container > div 1 ( wrapper div )
                    // ==============================
                    A Few Recent Projects
                */
            }
            <div>

                <h2>
                    A Glimpse Into <span style={ { color : 'var( --green-290 )' } }>Our Work</span>
                </h2>

                {
                    /*
                        // ==============================
                        // container > div 1 ( wrapper div ) > div 2 ( picture wrapper )
                        // ==============================
                    */
                }
                <div>

                    {
                        /*
                            // ==============================
                            // container > div 1 > div 2 > picture 1
                            // ==============================
                        */
                    }
                    <picture>
                        <source
                            media="( max-width : 620px )"
                            srcSet="/images/recent_work/recent_08_620.webp"
                            type="image/webp"
                        />
                        <source
                            srcSet="/images/recent_work/recent_08_1440.webp"
                            type="image/webp"
                        />
                        <img
                            src="/images/recent_work/recent_08_1440.jpg"
                            width={ 1440 }
                            height={ 810 }
                            loading="lazy"
                            // fetchpriority={ "high" } // needed in case someone scrolls down the
                            // page super fast
                            alt="Recently completed deck project"
                        />
                    </picture>

                    {
                        /*
                            // ==============================
                            // container > div 1 > div 2 > picture 2
                            // ==============================
                        */
                    }
                    <picture>
                        <source
                            media="( max-width : 620px )"
                            srcSet="/images/recent_work/recent_24_620.webp"
                            type="image/webp"
                        />
                        <source
                            srcSet="/images/recent_work/recent_24_1440.webp"
                            type="image/webp"
                        />
                        <img
                            src="/images/recent_work/recent_24_1440.jpg"
                            width={ 1440 }
                            height={ 958 }
                            loading="lazy"
                            // fetchpriority={ "high" } // needed in case someone scrolls down the
                            // page super fast
                            alt="Recently completed deck project"
                        />
                    </picture>

                    {
                        /*
                            // ==============================
                            // container > div 1 > div 2 > picture 3
                            // ==============================
                        */
                    }
                    <picture>
                        <source
                            media="( max-width : 620px )"
                            srcSet="/images/recent_work/recent_20_620.webp"
                            type="image/webp"
                        />
                        <source
                            srcSet="/images/recent_work/recent_20_1440.webp"
                            type="image/webp"
                        />
                        <img
                            src="/images/recent_work/recent_20_1440.jpg"
                            width={ 1440 }
                            height={ 958 }
                            loading="lazy"
                            // fetchpriority={ "high" } // needed in case someone scrolls down the
                            // page super fast
                            alt="Recently completed deck project"
                        />
                    </picture>

                </div>

            </div>

            {
                /*
                    // ==============================
                    // container > div 2 ( CTA )
                    // ==============================
                */
            }
            <div>

                <h3>Shade That&apos;s Built to Last</h3>

                <p>
                    From vinyl and cedar to aluminum and louvered systems, each
                    pergola is designed around the home and built to stand up to
                    every Utah season.
                </p>

                {
                    /*
                        // ==============================
                        // container > div 2 > div 3 ( schedule your free pergola estimate button )
                        // ==============================
                    */
                }
                <div>

                    <a href="#calendar-section">
                        <FaRegCalendarCheck />
                        Sche&shy;dule Your Free Per&shy;gola Esti&shy;mate
                    </a>

                </div>

            </div>

        </div>

    );

} // end of RecentWorkComponent

