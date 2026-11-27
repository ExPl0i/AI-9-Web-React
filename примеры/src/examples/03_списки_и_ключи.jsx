import { useState } from "react";

export const title = "3. Списки и ключи";
export const about = "Списки строятся методом map, у каждого элемента ключ key. Впишите заметку в первую строку обоих списков и нажмите «Новая поездка сверху»: слева заметка уедет к чужой поездке.";

const START = [{ id: 2, route: "Кемерово – Ленинск" }, { id: 1, route: "Кемерово – Березовский" }];

// У строки есть свое состояние – поле заметки (поле без value хранит текст само).
function TripRow({ trip }) {
  return (
    <li>
      {trip.route} <input aria-label={`Заметка: ${trip.route}`} placeholder="заметка" />
    </li>
  );
}

export default function KeysDemo() {
  const [trips, setTrips] = useState(START);
  function addOnTop() {
    const id = Math.max(...trips.map((t) => t.id)) + 1;
    setTrips([{ id, route: `Поездка номер ${id}` }, ...trips]);
  }
  return (
    <>
      <button type="button" onClick={addOnTop}>Новая поездка сверху</button>
      <div className="cols">
        <div className="box">
          <h2>key = номер в массиве</h2>
          <ul>{trips.map((trip, index) => <TripRow key={index} trip={trip} />)}</ul>
        </div>
        <div className="box">
          <h2>key = id поездки</h2>
          <ul>{trips.map((trip) => <TripRow key={trip.id} trip={trip} />)}</ul>
        </div>
      </div>
      <p className="muted">
        Слева новая поездка получила ключ 0, которым раньше была помечена первая строка. React решил, что строка 0
        осталась на месте, и оставил в ней старую заметку. Справа ключи не меняются, и React вставляет одну новую строку.
      </p>
    </>
  );
}
