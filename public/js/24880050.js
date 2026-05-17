const SUPABASE_URL = "https://qzamyksplnglhpfmenkt.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_eBhC4V0ndcDAu_nFNCi2sw_7smQOvRp";

const { createClient } = supabase;
const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function renderView(templateId, viewId, data) {
  const source = document.querySelector(`#${templateId}`).innerHTML;
  const template = Handlebars.compile(source);
  document.querySelector(`#${viewId}`).innerHTML = template({ data });
}

function handleLogoutButton() {
  document.querySelectorAll('.logout-btn').forEach((btn) => {
    btn.onclick = async () => {
      try {
        await supabaselogout();
      } catch (error) {
        alert(`Logout Error: ${error.message}`);
      }
    };
  });
}

async function handleUpdateProfile(e){
  e.preventDefault();

  const name = document.querySelector('#crud-modal #name');
  const id = document.querySelector("#crud-modal #id");
  const message = document.querySelector("#crud-modal #message")

  try {
  await updateUserProfile(id.value, name.value.trim());
  message.innerText = "";
  document.activeElement?.blur();
  document.querySelector("#crud-modal #close-btn").click();
  } catch (error) {
    console.error("Update User Error:", error);
    message.innerText = error.message;
  }
}

(async function initPage(){
  handleLogoutButton();
}) ();