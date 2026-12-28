// import React from 'react'


// const OpenHour = () => {
//     return (
//         <>
//             <section className="open-hour-area">
//                 <div className="container">
//                     <div className="row justify-content-center">
//                         <div className="col-lg-12 open-hour-wrap">
//                             <h1>Opening Hours</h1>
//                             <p>
//                                 Get ready to cast your vote and select the right one
//                             </p>
//                             <a className="open-btn" href="#"> <span className="circle"></span>We are open Now</a>
//                             <div className="date-list d-flex flex-row justify-content-center">
//                                 <ul className="colm-1">
//                                     <li>Monday - Friday</li>
//                                     <li>Saturday</li>
//                                     <li>Sunday</li>
//                                 </ul>
//                                 <ul className="colm-2">
//                                     <li><span>:</span>   10:00am to 05:00pm</li>
//                                     <li><span>:</span>   12:00am to 03:00pm</li>
//                                     <li><span>:</span>   closed</li>
//                                 </ul>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </>
//     )
// }
// export default OpenHour;




import React from 'react'

const OpenHour = () => {
    const getOpeningStatus = () => {
        const now = new Date()
        const day = now.getDay()
        const currentTime = now.getHours() * 60 + now.getMinutes()

        // Sunday = Closed
        if (day === 0) {
            return false
        }

        // Monday - Friday: 10:00 AM to 5:00 PM
        if (day >= 1 && day <= 5) {
            const openingTime = 10 * 60
            const closingTime = 17 * 60

            return currentTime >= openingTime && currentTime < closingTime
        }

        // Saturday: 12:00 PM to 3:00 PM
        if (day === 6) {
            const openingTime = 12 * 60
            const closingTime = 15 * 60

            return currentTime >= openingTime && currentTime < closingTime
        }

        return false
    }

    const isOpen = getOpeningStatus()

    return (
        <>
            <section className="open-hour-area">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-12 open-hour-wrap">
                            <h1>Opening Hours</h1>

                            <p>
                                Get ready to cast your vote and select the right one
                            </p>

                            <a className={`open-btn ${isOpen ? 'is-open' : 'is-closed'}`} href="#">
                                <span className="circle"></span>
                                {isOpen ? 'We are open Now' : 'We are Closed Now'}
                            </a>

                            <div className="date-list d-flex flex-row justify-content-center">
                                <ul className="colm-1">
                                    <li>Monday - Friday</li>
                                    <li>Saturday</li>
                                    <li>Sunday</li>
                                </ul>

                                <ul className="colm-2">
                                    <li><span>:</span> 10:00am to 05:00pm</li>
                                    <li><span>:</span> 12:00pm to 03:00pm</li>
                                    <li><span>:</span> closed</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OpenHour