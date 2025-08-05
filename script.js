async function loadDogFacts() {
  const url = 'https://dog-facts-api.herokuapp.com/api/v1/resources/dogs?number=5';
  try {
    const res = await fetch(url);
    const data = await res.json();

    const list = document.getElementById('dog-facts');
    list.innerHTML = '';
    
    let lengths = [];
    data.forEach(factObj => {
      const li = document.createElement('li');
      li.textContent = factObj.fact;
      list.appendChild(li);
      lengths.push(factObj.fact.length);
    });

    // Update Chart
    const ctx = document.getElementById('factsChart').getContext('2d');
    if (window.factsChart) window.factsChart.destroy();
    window.factsChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map((_, i) => `Fact ${i+1}`),
        datasets: [{
          label: 'Fact Length (characters)',
          data: lengths,
          backgroundColor: '#36a2eb'
        }]
      }
    });

  } catch (err) {
    console.error(err);
  }
}

// Load facts on start
loadDogFacts();
