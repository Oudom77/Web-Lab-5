const API_BASE = "https://corsproxy.io/?https://cambo-gazetteer.manethpak.dev/api/v1";

const API_PROVINCE = API_BASE + "/provinces";
const API_DISTRICT = API_BASE + "/districts"
const API_COMMUNE = API_BASE + "/communes"
const API_VILLAGE = API_BASE + "/villages"

const provinceSelect = document.getElementById("province");
const districtSelect = document.getElementById("district");
const communeSelect = document.getElementById("commune");
const villageSelect = document.getElementById("village");


function resetSelect(select, placeholder){
    select.innerHTML = ""
    const opt = new Option(placeholder, "")
    opt.disabled = true
    opt.selected = true
    select.add(opt)
}

async function loadProvinces() {

    resetSelect(provinceSelect, "Selecting province...")
    resetSelect(districtSelect, "Selecting district...")
    resetSelect(communeSelect, "Selecting commune...")
    resetSelect(villageSelect, "Selecting village...")

    const res = await fetch(API_PROVINCE);
    const json = await res.json();

    addProvinces(json.data)
    console.log(json.data)
}

async function loadDistrictsByProvince(provinceCode) {

    resetSelect(districtSelect, "Selecting district...")
    resetSelect(communeSelect, "Selecting commune...")
    resetSelect(villageSelect, "Selecting village...")

    const res = await fetch(API_DISTRICT + "?province=" + provinceCode);
    const json = await res.json();

    addDistricts(json.data)
    console.log(json.data)
}

async function loadCommuneByDistrict(districtCode) {
    
    resetSelect(communeSelect, "Selecting commune...")
    resetSelect(villageSelect, "Selecting village...")

    const res = await fetch(API_COMMUNE + "?district=" + districtCode)
    const json = await res.json()

    addCommune(json.data)
    console.log(json.data)
}

async function loadVillageByCommune(communeCode) {
    
    resetSelect(villageSelect, "Selecting village...")

    const res = await fetch(API_VILLAGE + "?commune=" + communeCode)
    const json = await res.json()

    addVillage(json.data)
    console.log(json.data)
}

function addProvinces(provinceList){

    resetSelect(districtSelect, "Select district...")

    provinceList.forEach((p) => {
        const label = p.name_en;
        const value = p.code;
        provinceSelect.add(new Option(label, value))
    });

}

function addDistricts(districtList){

    districtList.forEach((d) => {
        const label = d.name_en;
        const value = d.code;
        districtSelect.add(new Option(label, value))
    });

}

function addCommune(communeList){

    communeList.forEach((c) => {
        const label = c.name_en
        const value = c.code
        communeSelect.add(new Option(label, value))
    })

}

function addVillage(villageList){

    villageList.forEach((v) => {
        const label = v.name_en
        const value = v.code
        villageSelect.add(new Option(label, value))
    })

}

provinceSelect.addEventListener("change", () => {
    loadDistrictsByProvince(provinceSelect.value)
})

districtSelect.addEventListener("change", () => {
    loadCommuneByDistrict(districtSelect.value)
})

communeSelect.addEventListener("change", () => {
    loadVillageByCommune(communeSelect.value)
})

loadProvinces();

