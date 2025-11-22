const Team = () => {
  // Static data for demo
  const members = [
    { name: 'Sahil', role: 'Web Designer', github: 'https://github.com/Sahil792006' },
    { name: 'Saurav', role: 'Developer', github: 'https://github.com/sauravchauhan-18' },
    { name: 'Shivoy', role: 'Developer', github: 'https://github.com/shivoybudhiraja886' },
    { name: 'Tushar', role: 'Developer', github: 'https://github.com/Tushar-max-cmd' },
  ];

  return (
    <div className="container-box">
      <h2>Meet Our Team</h2>
      <div style={{display:'flex', flexWrap:'wrap', gap:'20px', justifyContent:'center'}}>
        {members.map((m) => (
          <div key={m.name} style={{background:'#f9f9f9', padding:'20px', borderRadius:'10px', width:'200px'}}>
            <img src={`https://placehold.co/100x100?text=${m.name.charAt(0)}`} style={{borderRadius:'50%', marginBottom:'10px'}} alt={m.name} />
            <h3>{m.name}</h3>
            <p>{m.role}</p>
            <a href={m.github} target="_blank" rel="noreferrer" style={{color:'#3182ce'}}>GitHub Profile</a>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Team;