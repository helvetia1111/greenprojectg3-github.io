const cmbStartMo = document.getElementById('startMo')
const cmbStartDa = document.getElementById('startDa')
const cmbStopMo = document.getElementById('stopMo')
const cmbStopDa = document.getElementById('stopDa')
const checkMixSeason11 = document.getElementById('mixSeason11')
const checkMixSeason12 = document.getElementById('mixSeason12')
const checkMixSeason13 = document.getElementById('mixSeason13')
const checkMixSeason14 = document.getElementById('mixSeason14')
const checkMixSeason21 = document.getElementById('mixSeason21')
const checkMixSeason22 = document.getElementById('mixSeason22')
const checkMixSeason23 = document.getElementById('mixSeason23')
const checkMixSeason24 = document.getElementById('mixSeason24')
const checkMixSeason31 = document.getElementById('mixSeason31')
const checkMixSeason32 = document.getElementById('mixSeason32')
const checkMixSeason33 = document.getElementById('mixSeason33')
const checkMixSeason34 = document.getElementById('mixSeason34')
const checkMixSeason41 = document.getElementById('mixSeason41')
const checkMixSeason42 = document.getElementById('mixSeason42')
const checkMixSeason43 = document.getElementById('mixSeason43')
const checkMixSeason44 = document.getElementById('mixSeason44')
const cmbStartHH1 = document.getElementById('startHH1')
const cmbStartMM1 = document.getElementById('startMM1')
const cmbStartHH2 = document.getElementById('startHH2')
const cmbStartMM2 = document.getElementById('startMM2')
const cmbStartHH3 = document.getElementById('startHH3')
const cmbStartMM3 = document.getElementById('startMM3')
const cmbStartHH4 = document.getElementById('startHH4')
const cmbStartMM4 = document.getElementById('startMM4')

export function setStartMo(mo) {
  cmbStartMo.selectedIndex = mo - 1
}

export function getStartMo() {
  let mo = cmbStartMo.selectedIndex + 1
  return mo
}

export function setStartDa(da) {
  cmbStartDa.selectedIndex = da - 1
}

export function getStartDa() {
  let da = cmbStartDa.selectedIndex + 1
  return da
}

export function setStopMo(mo) {
  cmbStopMo.selectedIndex = mo - 1
}

export function getStopMo() {
  let mo = cmbStopMo.selectedIndex + 1
  return mo
}

export function setStopDa(da) {
  cmbStopDa.selectedIndex = da - 1
}

export function getStopDa() {
  let da = cmbStopDa.selectedIndex + 1
  return da
}

export function setMixSeason(check) {
	checkMixSeason11.checked = ((check & 0x0001) != 0)
    checkMixSeason21.checked = ((check & 0x0002) != 0)
    checkMixSeason31.checked = ((check & 0x0004) != 0)
    checkMixSeason41.checked = ((check & 0x0008) != 0)
	checkMixSeason12.checked = ((check & 0x0010) != 0)
    checkMixSeason22.checked = ((check & 0x0020) != 0)
    checkMixSeason32.checked = ((check & 0x0040) != 0)
    checkMixSeason42.checked = ((check & 0x0080) != 0)
	checkMixSeason13.checked = ((check & 0x0100) != 0)
    checkMixSeason23.checked = ((check & 0x0200) != 0)
    checkMixSeason33.checked = ((check & 0x0400) != 0)
    checkMixSeason43.checked = ((check & 0x0800) != 0)
	checkMixSeason14.checked = ((check & 0x1000) != 0)
    checkMixSeason24.checked = ((check & 0x2000) != 0)
    checkMixSeason34.checked = ((check & 0x4000) != 0)
    checkMixSeason44.checked = ((check & 0x8000) != 0)
}

export function getMixSeason() {
  let check = 0
	
	if (checkMixSeason11.checked) {
    	check |= 0x0001
  	}
  	if (checkMixSeason21.checked) {
    	check |= 0x0002
  	}
  	if (checkMixSeason31.checked) {
    	check |= 0x0004
  	}
  	if (checkMixSeason41.checked) {
    	check |= 0x0008
  	}

	if (checkMixSeason12.checked) {
    	check |= 0x0010
  	}
  	if (checkMixSeason22.checked) {
    	check |= 0x0020
  	}
  	if (checkMixSeason32.checked) {
    	check |= 0x0040
  	}
  	if (checkMixSeason42.checked) {
    	check |= 0x0080
  	}

	if (checkMixSeason13.checked) {
    	check |= 0x0100
  	}
  	if (checkMixSeason23.checked) {
    	check |= 0x0200
  	}
  	if (checkMixSeason33.checked) {
    	check |= 0x0400
  	}
  	if (checkMixSeason43.checked) {
    	check |= 0x0800
  	}

	if (checkMixSeason14.checked) {
    	check |= 0x1000
  	}
  	if (checkMixSeason24.checked) {
    	check |= 0x2000
  	}
  	if (checkMixSeason34.checked) {
    	check |= 0x4000
  	}
  	if (checkMixSeason44.checked) {
    	check |= 0x8000
  	}
	
  	return check
}

export function setStartHH1(hh) {
  cmbStartHH1.selectedIndex = hh
}

export function getStartHH1() {
  let hh = cmbStartHH1.selectedIndex
  return hh
}

export function setStartHH2(hh) {
  cmbStartHH2.selectedIndex = hh
}

export function getStartHH2() {
  let hh = cmbStartHH2.selectedIndex
  return hh
}

export function setStartHH3(hh) {
  cmbStartHH3.selectedIndex = hh
}

export function getStartHH3() {
  let hh = cmbStartHH3.selectedIndex
  return hh
}

export function setStartHH4(hh) {
  cmbStartHH4.selectedIndex = hh
}

export function getStartHH4() {
  let hh = cmbStartHH4.selectedIndex
  return hh
}

export function setStartMM1(mm) {
  cmbStartMM1.selectedIndex = mm
}

export function getStartMM1() {
  let mm = cmbStartMM1.selectedIndex
  return mm
}

export function setStartMM2(mm) {
  cmbStartMM2.selectedIndex = mm
}

export function getStartMM2() {
  let mm = cmbStartMM2.selectedIndex
  return mm
}

export function setStartMM3(mm) {
  cmbStartMM3.selectedIndex = mm
}

export function getStartMM3() {
  let mm = cmbStartMM3.selectedIndex
  return mm
}

export function setStartMM4(mm) {
  cmbStartMM4.selectedIndex = mm
}

export function getStartMM4() {
  let mm = cmbStartMM4.selectedIndex
  return mm
}

export function disableSeason(dis) {
	cmbStartMo.disabled = dis
 	cmbStartDa.disabled = dis
  	cmbStopMo.disabled = dis
  	cmbStopDa.disabled = dis
  	checkMixSeason11.disabled = dis
	checkMixSeason21.disabled = dis
	checkMixSeason31.disabled = dis
	checkMixSeason41.disabled = dis
  	checkMixSeason12.disabled = dis
	checkMixSeason22.disabled = dis
	checkMixSeason32.disabled = dis
	checkMixSeason42.disabled = dis
  	checkMixSeason13.disabled = dis
	checkMixSeason23.disabled = dis
	checkMixSeason33.disabled = dis
	checkMixSeason43.disabled = dis
  	checkMixSeason14.disabled = dis
	checkMixSeason24.disabled = dis
	checkMixSeason34.disabled = dis
	checkMixSeason44.disabled = dis
  	cmbStartHH1.disabled = dis
  	cmbStartMM1.disabled = dis
  	cmbStartHH2.disabled = dis
  	cmbStartMM2.disabled = dis
  	cmbStartHH3.disabled = dis
  	cmbStartMM3.disabled = dis
  	cmbStartHH4.disabled = dis
  	cmbStartMM4.disabled = dis
}
