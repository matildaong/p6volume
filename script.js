// Initialize cuboids
function initCuboid(cuboidNum) {
    const widthInput = document.getElementById(`width${cuboidNum}`);
    const depthInput = document.getElementById(`depth${cuboidNum}`);
    const capacityInput = document.getElementById(`capacity${cuboidNum}`);
    const volumeInput = document.getElementById(`volume${cuboidNum}`);
    
    // Add event listeners
    widthInput.addEventListener('input', () => updateCuboid(cuboidNum));
    depthInput.addEventListener('input', () => updateCuboid(cuboidNum));
    capacityInput.addEventListener('input', () => updateCuboid(cuboidNum));
    volumeInput.addEventListener('input', () => updateCuboid(cuboidNum));
    
    // Initial update
    updateCuboid(cuboidNum);
}

function updateCuboid(cuboidNum) {
    // Get input values
    const width = parseFloat(document.getElementById(`width${cuboidNum}`).value);
    const depth = parseFloat(document.getElementById(`depth${cuboidNum}`).value);
    const capacity = parseFloat(document.getElementById(`capacity${cuboidNum}`).value);
    const volume = parseFloat(document.getElementById(`volume${cuboidNum}`).value);
    
    // Update display values
    document.getElementById(`width${cuboidNum}-val`).textContent = width;
    document.getElementById(`depth${cuboidNum}-val`).textContent = depth;
    document.getElementById(`capacity${cuboidNum}-val`).textContent = capacity;
    document.getElementById(`volume${cuboidNum}-val`).textContent = volume;
    
    // Calculate base area
    const baseArea = width * depth;
    document.getElementById(`basearea${cuboidNum}`).textContent = baseArea.toFixed(2);
    
    // Calculate water height: height = volume / (width * depth)
    const waterHeight = baseArea > 0 ? volume / baseArea : 0;
    const displayHeight = Math.min(waterHeight, capacity); // Cap at container height
    
    document.getElementById(`height${cuboidNum}`).textContent = waterHeight.toFixed(2);
    document.getElementById(`displayvolume${cuboidNum}`).textContent = volume.toFixed(2);
    
    // Update water visualization
    const cuboidElement = document.getElementById(`cuboid${cuboidNum}`);
    const waterElement = document.getElementById(`water${cuboidNum}`);
    const markerElement = document.getElementById(`marker${cuboidNum}`);
    
    // Calculate percentage for water height
    const waterPercentage = (displayHeight / capacity) * 100;
    waterElement.style.height = waterPercentage + '%';
    
    // Position height marker
    const markerPercentage = (waterHeight / capacity) * 100;
    if (markerPercentage > 100) {
        markerElement.style.top = '0%';
        markerElement.style.opacity = '1';
    } else {
        markerElement.style.top = (100 - markerPercentage) + '%';
        markerElement.style.opacity = '0.5';
    }
}

// Initialize both cuboids on page load
document.addEventListener('DOMContentLoaded', () => {
    initCuboid(1);
    initCuboid(2);
});
