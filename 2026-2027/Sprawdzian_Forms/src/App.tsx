import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import React, { useState } from 'react';

interface GuestProps {
  id?: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
  removeGuest?: React.MouseEventHandler;
}

const initialGuests: GuestProps[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

function GuestItem({ name, email, phone, ticketType, removeGuest }: GuestProps) {
  return (
    <article className="list-group-item px-0 py-3">

      <div className="d-flex align-items-center gap-3">

        <div className="guest-avatar">
          {name.split(" ")[0][0] + name.split(" ")[1][0]}
        </div>

        <div className="flex-grow-1">
          <div className="fw-semibold">
            {name}
          </div>
          <div className="small text-secondary">
            {email}
          </div>
          <div className="small text-secondary">
            {phone}
          </div>
        </div>

        <div className="text-end">
          {ticketType == "standard" ? <span className="badge bg-primary"> Standard </span> : null}
          {ticketType == "student" ? <span className="badge bg-success"> Student </span> : null}
          {ticketType == "vip" ? <span className="badge bg-warning text-dark"> VIP </span> : null}
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
              onClick={removeGuest}
            >
              Usuń
            </button>
          </div>
        </div>

      </div>

    </article>
  )
}

function GuestForm({ addGuest } : {addGuest: Function}) {
  const [formData, setFormData] = useState<GuestProps>({
    name: "",
    email: "",
    phone: "",
    ticketType: ""
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    event.stopPropagation();
    // console.log(formData);
    addGuest(formData);
    // setFormData({
    //   name: "",
    //   email: "",
    //   phone: "",
    //   ticketType: ""
    // });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>

      <div className="mb-3">
        <label className="form-label">
          Imię i nazwisko
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className="form-control is-invalid"
          placeholder="Jan Kowalski"
          value={formData.name}
          onChange={handleChange}
        />
        <div className="invalid-feedback">
          Podaj poprawne imię i nazwisko.
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Adres email
        </label>
        <input
          type="email"
          id="email"
          name='email'
          className="form-control is-invalid"
          placeholder="jan.kowalski@example.com"
          value={formData.email}
          onChange={handleChange}
        />
        <div className="invalid-feedback">
          Podaj email w poprawnym formacie.
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Numer telefonu
        </label>
        <input
          type="tel"
          id='phone'
          name='phone'
          className="form-control is-invalid"
          placeholder="+48 679 029 123"
          value={formData.phone}
          onChange={handleChange}
        />
        <div className="invalid-feedback">
          Podaj poprawny numer telefonu.
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Rodzaj biletu
        </label>
        <select
          name="ticketType"
          id="ticketType"
          className='form-select'
          value={formData.ticketType}
          onChange={handleChange}
        >
          <option value="standard">Standard</option>
          <option value="student">Student</option>
          <option value="vip">VIP</option>
          <option value="premium">Premium</option>
          <option value="speaker">Speaker</option>
        </select>
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100"
      >
        Dodaj uczestnika
      </button>

    </form>
  )
}

function App() {
  let arr = [0, 1, 2];
  arr.concat()
  const [guests, setGuests] = useState<GuestProps[]>(initialGuests);

  function addGuest(guest: GuestProps) {
    setGuests((prev) => (prev.concat(guest)));
  }

  function removeGuest(event: React.MouseEvent) {
    console.log(guests);
    console.log(event.target);
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            ULATOWSKI TOMASZ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guests.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10 - guests.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>
              {guests.length < 10 ? <GuestForm addGuest={addGuest}></GuestForm> : <span className='text-secondary'>Przepraszamy, wszystkie miejsca zostały już zajęte!</span>}
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guests.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                {guests.map((guest, index) => (
                  <GuestItem key={index} removeGuest={removeGuest} {...guest} />
                ))}
              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
