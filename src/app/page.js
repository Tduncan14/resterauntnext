import Image from "next/image";
import './home.css'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      <section className="HeadContainer">
        <div className="logoSide">

          <img className="logo" src="/photos/logo.svg" />


          <div className="logoContent">


            <div className="HONE">
              <h1>Exquisite dining</h1>
              <h1>since 1989</h1>



              <p>Experience our seasonal menu in beautiful country
                surroundings. Eat the freshest produce from the comfort of
                our farmhouse.
              </p>
            </div>


            <button>
              BOOK A TABLE
            </button>


          </div>

        </div>

        <div className="hero">

          <img className="foodHero" src="/photos/homepage/hero-bg-desktop@2x.jpg" />


        </div>


      </section>

      <section className="midContentContainer">

        <div className="overPhotocontent">

          <div className="overPhotoLeft">
            <div className="Leftimage">

              <img src="/photos/homepage/enjoyable-place-desktop.jpg" />

            </div>

            <div className="leftContent">

            </div>


          </div>



          <div className="overPhotoRight">

            <div className="Rightimage">

            </div>

            <div className="rightContent">

            </div>




          </div>


        </div>

      </section>



    </div>
  );
}
