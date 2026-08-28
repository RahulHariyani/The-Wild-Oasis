import Textwithimage from "../_components/Textwithimage";
import about1 from "@/public/images/about-1.jpg"
import about2 from "@/public/images/about-2.jpg"

export const metadata = {
    title: "About Us"
}

const About = () => {
  return (
    <section className="py-12">
      <h1 className="text-4xl md:text-5xl font-semibold text-accent-400 mb-4 text-center">
        About The Wild Oasis
      </h1>
      <p className="max-w-2xl mx-auto text-center text-lg text-primary-400 mb-8">
        Welcome to a place where nature and luxury meet.
      </p>
    <Textwithimage
      text="Wild Oasis is a small family business set deep in the heart of the Italian Dolomites. Surrounded by towering peaks and ancient forests, our luxury cabins offer the perfect escape from the noise of everyday Wild Oasis is a small family business set deep in the heart of the Italian Dolomites. Surrounded by towering peaks and ancient forests, our luxury cabins offer the perfect escape from the noise of everyday life. Here, you can reconnect with nature — and with the people who matter most."
      img={about1}
      imageposition="right"
    />
    <Textwithimage
      text="Since 1962, we have been welcoming guests from around the world to experience the raw beauty of the mountains. Each of our cabins is carefully designed to blend comfort with the wild, giving you a home away from home Wild Oasis is a small family business set deep in the heart of the Italian Dolomites. Surrounded by towering peaks and ancient forests, our luxury cabins offer the perfect escape from the noise of everyday where memories are made and cherished for a lifetime."
      img={about2}
      imageposition="left"
    />
    </section>
  );
};

export default About;