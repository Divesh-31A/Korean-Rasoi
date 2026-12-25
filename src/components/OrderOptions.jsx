import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './OrderOptions.css'

const profileKey = 'koreanRasoiProfile'
const modes = [
  { id: 'dine-in', label: 'Dine-in', icon: 'bi-shop', description: 'Order to your table' },
  { id: 'takeaway', label: 'Parcel / Takeaway', icon: 'bi-bag', description: 'Collect from the restaurant' },
  { id: 'delivery', label: 'Delivery', icon: 'bi-bicycle', description: 'Bring it to your door' },
]

function readProfile() {
  try {
    return JSON.parse(localStorage.getItem(profileKey))
  } catch {
    return null
  }
}

export default function OrderOptions({ onPlaceOrder, buttonLabel = 'Place order' }) {
  const [mode, setMode] = useState('dine-in')
  const [tableNumber, setTableNumber] = useState('')
  const [profile, setProfile] = useState(readProfile)
  const [addressId, setAddressId] = useState('primary')
  const [address, setAddress] = useState(profile?.address || '')
  const [phone, setPhone] = useState(profile?.mobile || '')
  const savedAddresses = profile?.savedAddresses || []
  useEffect(() => {
  const refreshProfile = () => {
  const nextProfile = readProfile()
  setProfile(nextProfile)
  setPhone(nextProfile?.mobile || '')
  setAddress(nextProfile?.address || '')
  setAddressId('primary')
  }
  window.addEventListener('profileUpdated', refreshProfile)
  return () => window.removeEventListener('profileUpdated', refreshProfile)
  }, [])
  function chooseAddress(event) {
  const selectedId = event.target.value
  setAddressId(selectedId)
  if (selectedId === 'primary') setAddress(profile?.address || '')
  else setAddress(savedAddresses.find((savedAddress) => String(savedAddress.id) === selectedId)?.address || '')
  }
  function handleSubmit(event) {
  event.preventDefault()
  onPlaceOrder({ mode, tableNumber, address, phone, customer: profile ? { name: profile.name, email: profile.email } : null })
  }
  return (
    <form className="order-options" onSubmit={handleSubmit}>
      <div className="order-options-heading"><span>Choose how you want to order</span><small>Required</small></div>
      <div className="order-mode-grid">{modes.map((option) => <button key={option.id} type="button" className={`order-mode ${mode === option.id ? 'active' : ''}`} onClick={() => setMode(option.id)}><i className={`bi ${option.icon}`} /><strong>{option.label}</strong><small>{option.description}</small></button>)}</div>
      {mode === 'dine-in' && <div className="order-field"><label htmlFor="table-number">Table number</label><select id="table-number" value={tableNumber} onChange={(event) => setTableNumber(event.target.value)} required><option value="">Select your table</option>{Array.from({ length: 12 }, (_, index) => <option key={index + 1} value={index + 1}>Table {index + 1}</option>)}</select><small>Your order will be sent to this table.</small></div>}
      {mode === 'takeaway' && <div className="order-field"><label htmlFor="takeaway-phone">Mobile number <small>(optional)</small></label><input id="takeaway-phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="For pickup updates" /></div>}
      {mode === 'delivery' && <div className="order-fields"><div className="order-field"><label htmlFor="delivery-phone">Mobile number</label><input id="delivery-phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+91 98765 43210" required /></div><div className="order-field">{profile && savedAddresses.length > 0 && <><label htmlFor="saved-address">Saved address</label><select id="saved-address" value={addressId} onChange={chooseAddress}><option value="primary">Primary address</option>{savedAddresses.map((savedAddress) => <option key={savedAddress.id} value={savedAddress.id}>{savedAddress.label}</option>)}</select></>}<label htmlFor="delivery-address">{profile && savedAddresses.length > 0 ? 'Address details' : 'Delivery address'}</label><textarea id="delivery-address" value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Flat, street, area, city" rows="2" required />{profile ? <small>Using details saved in your profile.</small> : <small><Link to="/profile">Create a profile</Link> to save this address for next time.</small>}</div></div>}
      <button type="submit" className="btn btn-danger order-submit">{buttonLabel} <i className="bi bi-arrow-right ms-2" /></button>
    </form>
  )
}
