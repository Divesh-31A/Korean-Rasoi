import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Profile.css'

const profileKey = 'koreanRasoiProfile'

function getProfile() {
  try {
    return JSON.parse(localStorage.getItem(profileKey))
  } catch {
    return null
  }
}

function Profile() {
  const [profile, setProfile] = useState(getProfile)
  const [view, setView] = useState(profile ? 'details' : 'register')
  const [form, setForm] = useState(profile || { name: '', mobile: '', email: '', password: '', address: '' })
  const [login, setLogin] = useState({ email: '', password: '' })
  const [newAddress, setNewAddress] = useState({ label: '', address: '' })
  const [message, setMessage] = useState('')

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function saveProfile(event) {
    event.preventDefault()
    const savedProfile = { ...form, savedAddresses: form.savedAddresses || (form.address ? [{ id: Date.now(), label: 'Home', address: form.address }] : []) }
    localStorage.setItem(profileKey, JSON.stringify(savedProfile))
    setProfile(savedProfile)
    setForm(savedProfile)
    setView('details')
    setMessage('Profile saved successfully.')
    window.dispatchEvent(new Event('profileUpdated'))
  }

  function signIn(event) {
    event.preventDefault()
    const savedProfile = getProfile()
    if (!savedProfile || savedProfile.email !== login.email || savedProfile.password !== login.password) {
      setMessage('No matching local account found. Register to create one.')
      return
    }
    setProfile(savedProfile)
    setForm(savedProfile)
    setView('details')
    setMessage('Welcome back.')
    window.dispatchEvent(new Event('profileUpdated'))
  }

  function addAddress(event) {
    event.preventDefault()
    const savedProfile = { ...profile, savedAddresses: [...(profile.savedAddresses || []), { ...newAddress, id: Date.now() }] }
    localStorage.setItem(profileKey, JSON.stringify(savedProfile))
    setProfile(savedProfile)
    setForm(savedProfile)
    setNewAddress({ label: '', address: '' })
    setMessage('New delivery address saved.')
    window.dispatchEvent(new Event('profileUpdated'))
  }

  function removeAddress(addressId) {
    const savedProfile = { ...profile, savedAddresses: profile.savedAddresses.filter((address) => address.id !== addressId) }
    localStorage.setItem(profileKey, JSON.stringify(savedProfile))
    setProfile(savedProfile)
    setForm(savedProfile)
  }

  function signOut() {
    setProfile(null)
    setView('login')
    setForm({ name: '', mobile: '', email: '', password: '', address: '' })
    setMessage('')
    window.dispatchEvent(new Event('profileUpdated'))
  }

  return (
    <main className="profile-page py-5">
      <div className="container">
        <div className="profile-heading"><span className="profile-kicker">Your Korean Rasoi</span><h1>Your profile, made personal.</h1><p>Save your details once and make every delivery order quicker.</p></div>
        {message && <div className="profile-message" role="status"><i className="bi bi-check-circle me-2" />{message}</div>}

        {!profile && <div className="row justify-content-center"><div className="col-lg-6"><div className="profile-card"><div className="profile-tabs"><button type="button" className={view === 'login' ? 'active' : ''} onClick={() => { setView('login'); setMessage('') }}>Log in</button><button type="button" className={view === 'register' ? 'active' : ''} onClick={() => { setView('register'); setMessage('') }}>Register</button></div>{view === 'login' ? <form onSubmit={signIn}><h2>Welcome back</h2><p className="profile-muted">Log in to use your saved delivery details.</p><label>Email<input type="email" value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} required /></label><label>Password<input type="password" value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} required /></label><button className="btn btn-danger profile-button">Log in</button></form> : <form onSubmit={saveProfile}><h2>Create your profile</h2><p className="profile-muted">Your details stay saved on this device.</p><div className="row g-3"><div className="col-md-6"><label>Full name<input name="name" value={form.name} onChange={updateForm} required /></label></div><div className="col-md-6"><label>Mobile number<input name="mobile" type="tel" value={form.mobile} onChange={updateForm} required /></label></div><div className="col-12"><label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} required /></label></div><div className="col-12"><label>Password<input name="password" type="password" value={form.password} onChange={updateForm} minLength="6" required /></label></div><div className="col-12"><label>Primary delivery address<textarea name="address" value={form.address} onChange={updateForm} rows="3" required /></label></div></div><button className="btn btn-danger profile-button">Create profile</button></form>}</div></div></div>}

        {profile && <div className="row g-4"><div className="col-lg-7"><div className="profile-card"><div className="profile-card-heading"><div><span className="profile-label">Personal details</span><h2>{profile.name}</h2></div><button type="button" className="btn btn-outline-secondary btn-sm" onClick={signOut}>Log out</button></div><form onSubmit={saveProfile}><div className="row g-3"><div className="col-md-6"><label>Full name<input name="name" value={form.name} onChange={updateForm} required /></label></div><div className="col-md-6"><label>Mobile number<input name="mobile" type="tel" value={form.mobile} onChange={updateForm} required /></label></div><div className="col-12"><label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} required /></label></div><div className="col-12"><label>Primary address<textarea name="address" value={form.address} onChange={updateForm} rows="3" required /></label></div></div><button className="btn btn-danger profile-button">Save changes</button></form></div></div><div className="col-lg-5"><div className="profile-card address-card"><span className="profile-label">Saved delivery addresses</span><h2>Where should we deliver?</h2>{(profile.savedAddresses || []).map((address) => <div className="saved-address" key={address.id}><div><strong>{address.label}</strong><p>{address.address}</p></div><button type="button" aria-label={`Remove ${address.label} address`} onClick={() => removeAddress(address.id)}><i className="bi bi-trash" /></button></div>)}<form className="add-address" onSubmit={addAddress}><input placeholder="Label (Home, Work...)" value={newAddress.label} onChange={(event) => setNewAddress({ ...newAddress, label: event.target.value })} required /><textarea placeholder="Full address" value={newAddress.address} onChange={(event) => setNewAddress({ ...newAddress, address: event.target.value })} rows="2" required /><button className="btn btn-outline-danger">Add address</button></form></div><div className="profile-next"><i className="bi bi-bag-heart" /><div><strong>Ready to order?</strong><p>Pick a dish and your details will be ready at delivery checkout.</p><Link to="/menu">Browse menu <i className="bi bi-arrow-right" /></Link></div></div></div></div>}
      </div>
    </main>
  )
}

export default Profile