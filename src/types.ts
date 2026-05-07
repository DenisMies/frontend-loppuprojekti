export type CustomerData = {
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
  _links: {
    self: {
      href: string;
    };
  };
};

export type Customer = Omit<CustomerData, "_links">;

export type Training = {
  id: number;
  date: string;
  duration: number;
  activity: string;
  customer: {
    firstname: string;
    lastname: string;
  };
};

export type TrainingInput = {
  date: string;
  duration: number | "";
  activity: string;
  customer: string;
};