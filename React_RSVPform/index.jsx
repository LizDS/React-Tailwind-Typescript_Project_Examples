const { useState } = React;

export function EventRSVPForm() {

const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [numberAttendees, setNumberAttendees] = useState('');
const [dietaryPreferences, setDietaryPreferences] = useState('');
const [additionalGuest, setAdditionalGuest ] = useState(false);
const [submissionMessage, setSubmissionMessage] = useState('hidden');

const handleAdditionalGuest = e => {
  const { value, checked } = e.target;
  setAdditionalGuest (checked ? true : false);
}

const handleSubmit = (event) => {
  event.preventDefault();
  setSubmissionMessage('unhide');
}

  return (
    <div className="container">
    <h1 className="header">Event RSVP Form</h1>
      <form className="form" method="post" action="" onSubmit={handleSubmit}>
        <section className="form-group">
          <label 
            htmlFor="name"
          >
            Name:
          </label>
          <input 
            className="input-padding"  
            type="text" 
            value={name} 
            id="name" 
            onChange={e => setName(e.target.value)}
            required
          />
        </section>
        <section className="form-group">
          <label 
            htmlFor="email"
          >
            Email:
          </label>
          <input 
            className="input-padding" 
            id="email" 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)}
            required
          />
        </section>
        <section className="form-group">
          <label 
            htmlFor="number-attendees" 
          >
            Number of Attendees:
          </label>
          <input 
            className="input-padding" id="number-attendees" name="number-attendees" 
            type="number"
            min="1"
            max="10" 
            value={numberAttendees} 
            onChange={e => setNumberAttendees(e.target.value)}
            required
          />
        </section>
         <section className="form-group">
          <label 
            htmlFor="dietary-preferences" 
          >
            Dietary Preferences (Optional):
          </label>
          <input 
            className="input-padding" id="dietary-preferences" 
            type="text"
            value={dietaryPreferences} 
            onChange={e => setDietaryPreferences(e.target.value)}
          />
        </section>
        <section className="checkbox">
          <label 
            htmlFor="additional-guest" 
          >
            Bringing additional guests? 
          </label>
          <input 
            type="checkbox"
            className="input-padding"
            id="additional-guest" 
            checked={additionalGuest} 
            onChange={handleAdditionalGuest}
            />
        </section>
        <section className="btn-wrap">
        <button 
          type="submit" 
          className="submit-btn"
          disabled={!name || !email || !numberAttendees}
          
        >
          Submit
        </button>
      </section>
      </form>
      <div className={submissionMessage} id="submission-message" aria-live="polite">
      <p>RSVP Submitted!</p>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Number of attendees: {numberAttendees}</p>
      <p>Dietary preferences: {dietaryPreferences|| "None"}</p>
      <p>Bringing additional guests: {additionalGuest? "Yes" : "No"}</p>
</div>
    </div>
  );
}