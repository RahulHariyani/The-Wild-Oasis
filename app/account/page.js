export const metadata = {
    title: "Account"
}

const Account = () => {
  return (
    <section className="py-12">
      <h1 className="text-4xl font-semibold text-accent-400 mb-6">
        Your Account
      </h1>
      <p className="max-w-3xl text-lg text-primary-300 leading-relaxed">
        Manage your profile, view your reservations, and update your
        preferences.
      </p>
    </section>
  );
};

export default Account;