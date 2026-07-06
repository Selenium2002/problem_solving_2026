function calculateDensity() {
    const mass = parseFloat(document.getElementById('mass').value);
    const volume = parseFloat(document.getElementById('volume').value);
    const unit = document.getElementById('unit').value;
    const resultDiv = document.getElementById('result');

    if (isNaN(mass) || isNaN(volume)) {
        resultDiv.style.display = 'block';
        resultDiv.style.backgroundColor = '#f8d7da';
        resultDiv.style.color = '#721c24';
        resultDiv.innerText = 'Not empty';
        return;
    }

    if (volume < 0 || mass < 0) {
        resultDiv.style.display = 'block';
        resultDiv.style.backgroundColor = '#f8d7da';
        resultDiv.style.color = '#721c24';
        resultDiv.innerText = 'Not negative';
        return;
    }

    if (volume === 0) {
        resultDiv.style.display = 'block';
        resultDiv.style.backgroundColor = '#f8d7da';
        resultDiv.style.color = '#721c24';
        resultDiv.innerText = 'Non-zero';
        return;
    }

    
    
    
    
    const density = mass / volume;
    
    if (density > 1000000) {
        resultDiv.style.display = 'block';
        resultDiv.style.backgroundColor = '#f8d7da';
        resultDiv.style.color = '#721c24';
        resultDiv.innerText = 'Not more than 1 million';
        return;
    }

    resultDiv.style.display = 'block';
    resultDiv.style.backgroundColor = '#e9ecef';
    resultDiv.style.color = '#333';
    resultDiv.innerText = `Density = ${density.toFixed(4)} ${unit}`;
}
