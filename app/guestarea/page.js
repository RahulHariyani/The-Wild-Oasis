export const metadata = {
  title: "Guest Area"
}

const GuestArea = () => {
  return (  
      <section className="py-12">
        <h1 className="text-4xl font-semibold text-accent-400 mb-6">
          Guest Area
        </h1>
        <p className="max-w-3xl text-lg text-primary-300 leading-relaxed">
          Welcome back! Access your bookings and everything you need for a perfect
          stay at The Wild Oasis.
        </p>
      </section>
    
  );
};

export default GuestArea;