import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className="text-center">
    <div className="p-4 bg-teal-900">
    <h2 className='font-bold text-white'>SkillSwap</h2> 
    <h3 className='font-medium mb-4 text-yellow-500'>Empowering peer-to-peer learning</h3>
    <a href=''className='mr-8 text-white font-medium'>Terms and Conditions</a>
    <a href='' className='mb-4 text-white font-medium'>Privacy Policy</a><br /><br />
    {/* <!-- Section: Social media --> */}
    <section className="mb-4 mt-2">
      {/* <!-- Facebook --> */}
      <a className="text-white shadow m-1" href="#!" style={{backgroundClip:"#0082ca",color:"white",padding:"12px",borderRadius:"30%",textAlign:"center"}} >
      <i className="fab fa-facebook-f">
      </i></a>

      {/* <!-- Twitter --> */}
      <a className="text-white shadow m-1"
        style={{backgroundClip:"#55acee",color:"white",padding:"12px",borderRadius:"30%",textAlign:"center"}}
        href="#!">
        <i className="fab fa-twitter"></i></a>

      {/* <!-- Google --> */}
      <a
        className="text-white shadow m-1"
        style={{backgroundClip:"#dd4b39",color:"white",padding:"12px",borderRadius:"30%",textAlign:"center"}}
        href="#!">
        <i className="fab fa-google"></i></a>

      {/* <!-- Instagram --> */}
      <a
        className="text-white shadow m-1"
        style={{backgroundClip:"#ac2bac",color:"white",padding:"12px",borderRadius:"30%",textAlign:"center"}}
        href="#!">
        <i className="fab fa-instagram"></i></a>

      {/* <!-- Linkedin --> */}
      <a
        className="text-white shadow m-1"
        style={{backgroundClip:"#0082ca",color:"white",padding:"12px",borderRadius:"30%",textAlign:"center"}}
        href="#!"><i className="fab fa-linkedin-in"></i></a>

      {/* <!-- Github --> */}
      <a
        className="text-white shadow m-1"
        style={{backgroundClip:"#333333",color:"white",padding:"12px",borderRadius:"30%",textAlign:"center"}}
        href="#!"><i className="fab fa-github"></i></a>

    </section>
    {/* <!-- Section: Social media --> */}
  </div>
  {/* <!-- Grid container --> */}

  {/* <!-- Copyright --> */}
  <div className="text-center p-3 bg-teal-100 text-blue-900 font-bold">
    © 2026 Copyright: &nbsp;&nbsp;
    <a className="text-black font-bold" href="">SkillSwap.com</a>
  </div>
  {/* <!-- Copyright --> */}
    </footer>
    </>
  )
}

export default Footer