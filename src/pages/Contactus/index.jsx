const Contactus = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-start bg-[#1C233D] text-white">
      <div className="flex flex-col items-center justify-between pt-24">
        <h1 className="my-3 text-3xl font-bold">CONTACT US</h1>
        <div className="w-2/3">
          {/* <h2 className="my-3 text-left text-3xl font-bold">
          Refunds & Cancellations Policy
        </h2> */}
          <p className="text-xl text-[#CACBCD]">
            Email Address: hello@careerninja.in
            <br />
            Whatsapp Number: +91-9160950649
            <br/>
            Calling Number: +91-8735089992
            <br />
            <br />
            Physical Address: Kapadia Apartment, 502, SV Rd, Vile Parle West,
            Mumbai, Maharashtra 400056
            <br />
            <br />
         
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contactus;
