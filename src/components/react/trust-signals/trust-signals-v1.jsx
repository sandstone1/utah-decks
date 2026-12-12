


// import in the Font Awesome calendar check icon
import { FaRegCalendarCheck } from "react-icons/fa6";
// import in the Material Design phone icon
import { MdOutlinePhoneAndroid } from "react-icons/md";
// import in the Bootstrap shield icon
import { BsShieldCheck } from "react-icons/bs";
// import in the Font Awesome star icon
import { FaRegStar } from "react-icons/fa6";
// import in the Feather layer outline icon
import { FiLayers } from "react-icons/fi";
// import in the Bootstrap pin map icon
import { BsPinMap } from "react-icons/bs";
// import in the Font Awesome map marker icon
import { FaMapMarkerAlt } from "react-icons/fa";
// import in the Font Awesome map icon
import { FaRegMap } from "react-icons/fa";
// import in our stylesheet
import styles from './trust-signals-v1.module.scss';



export default function TrustSignalsComponent() {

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

        <div className={ styles.trustSignalsContainer }>

            {
                /*
                    // ==============================
                    // container > div 1 ( trust signals )
                    // ==============================
                */
            }
            <div>
    
                <div>
    
                    <MdOutlinePhoneAndroid style={ { verticalAlign : '-5.0px', fontSize : '2.2rem', margin : '0 -1.1rem 0 0' } } />
    
                    <a
                        href="tel:385-425-2299"
                    >
                        &#40;385&#41; 425&#45;2299
                    </a>
    
                </div>
    
                <div>
    
                    <FaRegStar style={ { verticalAlign: '-5.5px', fontSize: '2.3rem', margin: '0 1.0rem 0 0' } } />
    
                    <span>300+ Happy Customers</span>
    
                </div>
    
                <div>
                    <span>
                        <FiLayers style={ { verticalAlign: '-5.5px', fontSize: '2.4rem', margin: '0 1.0rem 0 0' } } />
                        Trex & TimberTech Decks
                    </span>
                </div>
    
                <div>
    
                    <FaRegMap style={ { verticalAlign: '-5.5px', fontSize: '2.25rem', margin: '0 1.0rem 0 0' } } />
    
                    <span>Northern Utah Deck Builder</span>
    
                </div>
    
            </div>
    
        </div>

    );

} // end of TrustSignalsComponent

