import streamlit as st
import pandas as pd
from datetime import datetime
import json
import random
import string
import plotly.graph_objects as go
import plotly.express as px

# Page config
st.set_page_config(
    page_title="⚔️ Brute Force Simulator",
    page_icon="⚔️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
st.markdown("""
<style>
    .main {
        background-color: #0a0e27;
        color: #e0e0e0;
    }
    
    .disclaimer-box {
        background-color: #330000;
        border: 2px solid #ff0000;
        padding: 20px;
        border-radius: 8px;
        color: #ff0000;
    }
    
    .success-box {
        background-color: #003300;
        border: 2px solid #10b981;
        padding: 20px;
        border-radius: 8px;
        color: #10b981;
    }
    
    .found-box {
        background-color: #330000;
        border: 2px solid #ff0000;
        padding: 20px;
        border-radius: 8px;
        color: #ff0000;
    }
</style>
""", unsafe_allow_html=True)

# Initialize session state
if 'authorized' not in st.session_state:
    st.session_state.authorized = False
if 'user_database' not in st.session_state:
    st.session_state.user_database = {}
if 'attack_results' not in st.session_state:
    st.session_state.attack_results = None
if 'predefined_users_loaded' not in st.session_state:
    st.session_state.predefined_users_loaded = False
if 'generated_wordlist' not in st.session_state:
    st.session_state.generated_wordlist = None

# ============================================================================
# UTILITY FUNCTIONS - USER GENERATION & PASSWORD MANAGEMENT
# ============================================================================

REALISTIC_USERNAMES = [
    "admin", "root", "user", "john_smith", "jane_doe", "mike_johnson", "sarah_williams",
    "alex_taylor", "chris_martinez", "jordan_anderson", "casey_thomas", "morgan_jackson",
    "riley_white", "avery_harris", "quinn_martin", "parker_thompson", "blake_garcia",
    "sam_rodriguez", "jordan_lee", "taylor_harris", "casey_clark", "morgan_lewis",
    "alex_walker", "jamie_hall", "alex_robinson", "sam_young", "casey_Allen",
    "morgan_king", "taylor_wright", "jordan_lopez", "riley_hill", "casey_scott",
    "parker_green", "blake_adams", "avery_nelson", "quinn_carter", "sam_roberts",
    "alex_phillips", "jordan_campbell", "morgan_parker", "casey_evans", "taylor_edwards",
    "riley_collins", "jamie_stewart", "morgan_morris", "alex_rogers", "sam_cook",
    "parker_morgan", "blake_Peterson", "avery_brady", "casey_rivers", "quinn_bishop"
]

REALISTIC_PASSWORDS = [
    "Secure@Pass123", "MyP@ssw0rd", "Tr0pic@lD@ys", "BlueSky#2024", "Dragon@Fire99",
    "Phoenix@Rise23", "Thunder#Storm45", "Ocean@Wave67", "Forest@Green89", "Desert@Sun01",
    "Mountain#Peak12", "River@Flow34", "Valley@Echo56", "Island@Paradise78", "Cloud@Sky90",
    "Solar@Energy11", "Lunar@Night22", "Star@Bright33", "Galaxy@Space44", "Cosmic@Ray55",
    "Meteor@Shower66", "Aurora@Borealis77", "Rainbow@Colors88", "Sunset@Gold99", "Sunrise@Red00",
    "Flower@Garden11", "Tree@Nature22", "Leaf@Green33", "Seed@Growth44", "Root@Deep55",
    "Spring@Fresh66", "Summer@Warm77", "Autumn@Harvest88", "Winter@Cold99", "Season@Change00",
    "Diamond@Gem11", "Ruby@Red22", "Sapphire@Blue33", "Emerald@Green44", "Gold@Yellow55",
    "Silver@Metal66", "Copper@Shine77", "Bronze@Brown88", "Platinum@Bright99", "Crystal@Clear00"
]

def generate_predefined_users():
    """Generate 50 random realistic users with hidden passwords"""
    users = {}
    selected_usernames = random.sample(REALISTIC_USERNAMES, min(50, len(REALISTIC_USERNAMES)))
    selected_passwords = random.sample(REALISTIC_PASSWORDS, min(50, len(REALISTIC_PASSWORDS)))
    
    for username, password in zip(selected_usernames, selected_passwords):
        users[username] = password
    
    return users

def generate_wordlist(predefined_passwords: list, num_random: int = 450) -> str:
    """Generate 500-line wordlist with actual passwords + random ones"""
    wordlist = predefined_passwords.copy()
    
    # Generate random passwords
    random_passwords = []
    for _ in range(num_random):
        length = random.randint(8, 16)
        pwd = ''.join(random.choices(string.ascii_letters + string.digits + string.punctuation, k=length))
        random_passwords.append(pwd)
    
    wordlist.extend(random_passwords)
    random.shuffle(wordlist)
    
    return '\n'.join(wordlist)

def add_user_to_database(username: str, password: str):
    """Add user to mock database"""
    if username.strip():
        st.session_state.user_database[username.strip()] = password.strip()
        return True
    return False

def remove_user_from_database(username: str):
    """Remove user from mock database"""
    if username in st.session_state.user_database:
        del st.session_state.user_database[username]
        return True
    return False

def brute_force_attack(usernames: list, password_list: list) -> dict:
    """Simulate brute force attack on multiple usernames"""
    result = {
        "usernames": usernames,
        "totalUsersTargeted": len(usernames),
        "totalAttempts": 0,
        "cracked": False,
        "crackedUsers": [],
        "foundPasswords": {},
        "attempts": [],
        "timestamp": datetime.now().isoformat()
    }
    
    # Track which users have been cracked
    cracked_set = set()
    
    for username in usernames:
        if username not in st.session_state.user_database:
            continue
        
        if username in cracked_set:
            continue
        
        target_password = st.session_state.user_database[username]
        
        for attempt_num, password in enumerate(password_list, 1):
            result["totalAttempts"] += 1
            is_match = password.strip() == target_password
            result["attempts"].append({
                "attemptNumber": result["totalAttempts"],
                "username": username,
                "password": password.strip(),
                "success": is_match
            })
            
            if is_match:
                result["cracked"] = True
                result["crackedUsers"].append(username)
                result["foundPasswords"][username] = password.strip()
                cracked_set.add(username)
                break  # Move to next user after cracking this one
    
    return result

# ============================================================================
# AUTHORIZATION GATE
# ============================================================================

def show_authorization_gate():
    """Display authorization gate"""
    st.markdown("### ⚔️ BRUTE FORCE SIMULATOR - AUTHORIZATION GATE")
    
    st.markdown("""
    <div style="background-color: #330000; border: 2px solid #ff0000; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #ff0000;">⚠️ CRITICAL LEGAL NOTICE</h3>
        <p style="color: #ff0000; line-height: 1.8;">
        <strong>This application is strictly for EDUCATIONAL PURPOSES</strong><br><br>
        • Password testing is only permitted on systems you own or have <strong>explicit written authorization</strong> to test<br>
        • <strong>Unauthorized</strong> password testing is illegal and violates computer fraud laws<br>
        • Violators may face criminal prosecution and imprisonment<br>
        • This tool operates exclusively on mock data<br>
        • Do not use against real systems without explicit permission
        </p>
    </div>
    """, unsafe_allow_html=True)
    
    col1, col2 = st.columns([3, 1])
    
    with col1:
        accepted = st.checkbox(
            "I understand and accept all terms. This is for authorized testing only.",
            key="disclaimer_check"
        )
    
    with col2:
        if st.button("🔓 ACCEPT", use_container_width=True):
            if accepted:
                st.session_state.authorized = True
                st.rerun()
            else:
                st.error("Accept terms to continue.")
    
    st.stop()

if not st.session_state.authorized:
    show_authorization_gate()

# ============================================================================
# GENERATE REPORT FUNCTIONS
# ============================================================================

def generate_html_report(results: dict, user_db: dict) -> str:
    """Generate HTML report"""
    total_users = len(user_db)
    cracked_status = "🔴 CRACKED ✅" if results["cracked"] else "🟢 NOT FOUND ❌"
    cracked_count = len(results.get("crackedUsers", []))
    
    html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Brute Force Simulator - Report</title>
        <style>
            body {{
                font-family: Arial, sans-serif;
                background-color: #0a0e27;
                color: #e0e0e0;
                padding: 20px;
                margin: 0;
            }}
            .container {{
                max-width: 1200px;
                margin: 0 auto;
                background-color: #1a1f3a;
                padding: 30px;
                border-radius: 8px;
                border: 1px solid #333;
            }}
            h1, h2 {{
                color: #10b981;
                border-bottom: 2px solid #10b981;
                padding-bottom: 10px;
            }}
            .metric {{
                display: inline-block;
                background-color: #242d47;
                padding: 15px 20px;
                margin: 10px 10px 10px 0;
                border-radius: 5px;
                border-left: 4px solid #10b981;
            }}
            .metric-label {{
                font-size: 12px;
                color: #888;
                text-transform: uppercase;
            }}
            .metric-value {{
                font-size: 24px;
                font-weight: bold;
                color: #10b981;
            }}
            table {{
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
            }}
            th, td {{
                padding: 12px;
                text-align: left;
                border-bottom: 1px solid #333;
            }}
            th {{
                background-color: #242d47;
                color: #10b981;
                font-weight: bold;
            }}
            tr:hover {{
                background-color: #242d47;
            }}
            .success {{
                color: #10b981;
            }}
            .failed {{
                color: #ef4444;
            }}
            .password-found {{
                background-color: #330000;
                border: 2px solid #ff0000;
                padding: 20px;
                margin: 20px 0;
                border-radius: 8px;
                color: #ff0000;
            }}
            .password-notfound {{
                background-color: #003300;
                border: 2px solid #10b981;
                padding: 20px;
                margin: 20px 0;
                border-radius: 8px;
                color: #10b981;
            }}
            .timestamp {{
                color: #888;
                font-size: 12px;
                margin-top: 20px;
                text-align: center;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <h1>⚔️ Brute Force Simulator - Attack Report</h1>
            
            <h2>Attack Summary</h2>
            <div>
                <div class="metric">
                    <div class="metric-label">Target Users</div>
                    <div class="metric-value">{results.get('totalUsersTargeted', 1)}</div>
                </div>
                <div class="metric">
                    <div class="metric-label">Users Cracked</div>
                    <div class="metric-value">{cracked_count}</div>
                </div>
                <div class="metric">
                    <div class="metric-label">Total Attempts</div>
                    <div class="metric-value">{results['totalAttempts']}</div>
                </div>
                <div class="metric">
                    <div class="metric-label">Database Users</div>
                    <div class="metric-value">{total_users}</div>
                </div>
            </div>
            
            <h2>Attack Result</h2>
    """
    
    if results["cracked"]:
        cracked_list = "<ul>"
        for username, password in results.get('foundPasswords', {}).items():
            cracked_list += f'<li><strong>{username}:</strong> <code style="color: #ff9999; font-family: monospace;">{password}</code></li>'
        cracked_list += "</ul>"
        
        html += f'''
            <div class="password-found">
                <h3>🚨 PASSWORD(S) FOUND!</h3>
                {cracked_list}
                <p><strong>Total Attempts:</strong> {results['totalAttempts']}</p>
            </div>
        '''
    else:
        html += '''
            <div class="password-notfound">
                <h3>✅ Password Not Found</h3>
                <p>The passwords were not found in the provided wordlist.</p>
            </div>
        '''
    
    # Attempts table
    html += '''
            <h2>Attack Attempts (Last 50)</h2>
            <table>
                <tr>
                    <th>Attempt #</th>
                    <th>Username</th>
                    <th>Password</th>
                    <th>Status</th>
                </tr>
    '''
    
    for attempt in results['attempts'][-50:]:
        status = '<span class="success">✓ MATCH</span>' if attempt['success'] else '<span class="failed">✗ No Match</span>'
        html += f'''
                <tr>
                    <td>{attempt['attemptNumber']}</td>
                    <td>{attempt['username']}</td>
                    <td><code style="background-color: #242d47; padding: 2px 5px; border-radius: 3px;">{attempt['password']}</code></td>
                    <td>{status}</td>
                </tr>
        '''
    
    html += '''
            </table>
            
            <h2>Database Users</h2>
            <table>
                <tr>
                    <th>Username</th>
                    <th>Status</th>
                </tr>
    '''
    
    for username in sorted(user_db.keys()):
        if username in results.get('crackedUsers', []):
            target_user = "🎯 CRACKED"
        else:
            target_user = "Regular User"
        html += f'<tr><td>{username}</td><td>{target_user}</td></tr>'
    
    html += f'''
            </table>
            
            <div class="timestamp">
                Report Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}<br>
                ⚠️ This is an educational tool for authorized testing only.
            </div>
        </div>
    </body>
    </html>
    '''
    
    return html

def generate_csv_report(results: dict, user_db: dict) -> str:
    """Generate CSV report"""
    csv = "Brute Force Simulator - Attack Report\n"
    csv += f"Report Generated,{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n"
    
    csv += "ATTACK SUMMARY\n"
    csv += f"Target Users,{results.get('totalUsersTargeted', 1)}\n"
    csv += f"Users Cracked,{len(results.get('crackedUsers', []))}\n"
    csv += f"Total Attempts,{results['totalAttempts']}\n"
    csv += f"Cracked,{'Yes' if results['cracked'] else 'No'}\n"
    csv += f"Database Users,{len(user_db)}\n\n"
    
    csv += "CRACKED USERS\n"
    csv += "Username,Password\n"
    for username, password in results.get('foundPasswords', {}).items():
        csv += f"{username},\"{password}\"\n"
    csv += "\n"
    
    csv += "ATTACK ATTEMPTS\n"
    csv += "Attempt #,Username,Password,Status\n"
    for attempt in results['attempts']:
        status = "MATCH" if attempt['success'] else "No Match"
        csv += f"{attempt['attemptNumber']},{attempt['username']},\"{attempt['password']}\",{status}\n"
    
    csv += "\nDATABASE USERS\n"
    csv += "Username\n"
    for username in sorted(user_db.keys()):
        csv += f"{username}\n"
    
    return csv

def generate_txt_report(results: dict, user_db: dict) -> str:
    """Generate text report"""
    txt = "=" * 80 + "\n"
    txt += "BRUTE FORCE SIMULATOR - ATTACK REPORT\n"
    txt += "=" * 80 + "\n\n"
    
    txt += f"Report Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n"
    
    txt += "ATTACK SUMMARY\n"
    txt += "-" * 80 + "\n"
    txt += f"Target Users:       {results.get('totalUsersTargeted', 1)}\n"
    txt += f"Users Cracked:      {len(results.get('crackedUsers', []))}\n"
    txt += f"Total Attempts:     {results['totalAttempts']}\n"
    txt += f"Status:             {'✓ CRACKED' if results['cracked'] else '✗ NOT FOUND'}\n"
    txt += f"Database Users:     {len(user_db)}\n"
    txt += "\n"
    
    txt += "ATTACK RESULT\n"
    txt += "-" * 80 + "\n"
    if results['cracked']:
        txt += "USERS CRACKED:\n"
        for username, password in results.get('foundPasswords', {}).items():
            txt += f"  • {username}: {password}\n"
        txt += f"Found after {results['totalAttempts']} attempts\n"
    else:
        txt += "Passwords not found in the provided wordlist.\n"
    txt += "\n"
    
    txt += "ATTACK ATTEMPTS (Last 50)\n"
    txt += "-" * 80 + "\n"
    txt += f"{'#':<8} {'Username':<20} {'Password':<25} {'Status':<12}\n"
    txt += "-" * 80 + "\n"
    for attempt in results['attempts'][-50:]:
        status = "✓ MATCH" if attempt['success'] else "✗ No Match"
        username = attempt['username'][:17]
        pwd = attempt['password'][:22] + "..." if len(attempt['password']) > 22 else attempt['password']
        txt += f"{attempt['attemptNumber']:<8} {username:<20} {pwd:<25} {status:<12}\n"
    txt += "\n"
    
    txt += "DATABASE USERS\n"
    txt += "-" * 80 + "\n"
    for username in sorted(user_db.keys()):
        marker = " (CRACKED)" if username in results.get('crackedUsers', []) else ""
        txt += f"  • {username}{marker}\n"
    txt += "\n"
    
    txt += "=" * 80 + "\n"
    txt += "⚠️  This is an educational tool for authorized testing only.\n"
    txt += "=" * 80 + "\n"
    
    return txt

# ============================================================================
# MAIN APPLICATION
# ============================================================================

st.markdown("### ⚔️ BRUTE FORCE SIMULATOR")

# Sidebar - User Database Management
with st.sidebar:
    st.markdown("### 👥 USER DATABASE")
    
    # Load predefined users
    col1, col2 = st.columns(2)
    with col1:
        if st.button("🔄 Load 50 Users", use_container_width=True):
            predefined = generate_predefined_users()
            st.session_state.user_database = predefined
            st.session_state.predefined_users_loaded = True
            st.success("✅ 50 realistic users loaded!")
            st.rerun()
    
    with col2:
        if st.button("🗑️ Clear All", use_container_width=True):
            st.session_state.user_database = {}
            st.session_state.predefined_users_loaded = False
            st.rerun()
    
    st.markdown("---")
    st.markdown("**Add Custom Users**")
    
    with st.form("add_user_form"):
        col1, col2 = st.columns(2)
        
        with col1:
            new_username = st.text_input("Username", placeholder="john_doe")
        
        with col2:
            new_password = st.text_input("Password", placeholder="MyPass@123", type="password")
        
        submitted = st.form_submit_button("➕ ADD USER", use_container_width=True)
        
        if submitted:
            if new_username and new_password:
                add_user_to_database(new_username, new_password)
                st.success(f"✅ User '{new_username}' added!")
                st.rerun()
            else:
                st.error("Enter both username and password")
    
    # Display current users (only usernames visible, not passwords)
    st.markdown("---")
    st.markdown("**Current Users in Database:**")
    
    if st.session_state.user_database:
        st.caption(f"Total: {len(st.session_state.user_database)} users")
        
        # Show users in a scrollable area
        col1, col2 = st.columns([3, 1])
        with col1:
            for username in sorted(st.session_state.user_database.keys()):
                st.write(f"👤 {username}")
        with col2:
            for username in sorted(st.session_state.user_database.keys()):
                if st.button("🗑️", key=f"del_{username}"):
                    remove_user_from_database(username)
                    st.success(f"Removed '{username}'")
                    st.rerun()
    else:
        st.info("No users in database")
    
    st.markdown("---")
    st.caption("⚠️ Passwords are hidden from view for security")

# Main content
if not st.session_state.user_database:
    st.info("👈 Click 'Load 50 Users' in the sidebar to get started, or add custom users!")
else:
    st.markdown("**Step: Brute Force Attack Simulation**")
    
    # Multi-user selection
    target_usernames = st.multiselect(
        "Select Target Users (choose one or more)",
        sorted(list(st.session_state.user_database.keys())),
        help="Select users to attack"
    )
    
    st.markdown("---")
    
    col1, col2, col3 = st.columns([1, 1, 1])
    
    with col1:
        if st.button("📋 Generate 500-Word Wordlist", use_container_width=True):
            actual_passwords = list(st.session_state.user_database.values())
            wordlist = generate_wordlist(actual_passwords, num_random=450)
            st.session_state.generated_wordlist = wordlist
            st.success("✅ Wordlist generated!")
            st.info(f"The wordlist contains all {len(st.session_state.user_database)} actual passwords + 450 random passwords")
    
    if st.session_state.generated_wordlist:
        # Copy wordlist button - shows preview
        with col2:
            show_full_wordlist = st.checkbox("📋 Show Full Wordlist (all 500)", value=False)
        
        if show_full_wordlist:
            st.success("✅ Full wordlist shown below - copy from the code block:")
            st.code(st.session_state.generated_wordlist, language="text")
        else:
            st.info("📋 Preview of first 20 passwords (out of 500):")
            preview_lines = st.session_state.generated_wordlist.split('\n')[:20]
            st.code('\n'.join(preview_lines) + '\n... (480 more passwords)', language="text")
        
        # Download wordlist button
        col1b, col2b, col3b = st.columns([1, 1, 1])
        with col1b:
            st.download_button(
                label="📥 Download Full Wordlist",
                data=st.session_state.generated_wordlist,
                file_name=f"wordlist_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt",
                mime="text/plain",
                use_container_width=True
            )
        
        with col3:
            if st.button("🔄 Generate New", use_container_width=True):
                st.session_state.generated_wordlist = None
                st.rerun()
    
    # Manual wordlist input
    st.markdown("---")
    st.markdown("**Or Paste Your Own Wordlist**")
    
    wordlist_text = st.text_area(
        "Password Wordlist",
        placeholder="password123\nadmin\nletmein\ntest123\n...",
        height=150,
        help="One password per line"
    )
    
    wordlist = [w.strip() for w in wordlist_text.split('\n') if w.strip()]
    st.caption(f"📋 {len(wordlist)} passwords loaded")
    
    # Attack button
    st.markdown("---")
    col1, col2, col3 = st.columns([1, 1, 1])
    
    with col1:
        if st.button("▶️ START ATTACK", use_container_width=True, key="brute_start"):
            if not target_usernames:
                st.error("Select at least one user to attack")
            elif len(wordlist) == 0:
                st.error("Enter at least one password or generate the wordlist")
            else:
                with st.spinner("🔓 Attacking..."):
                    results = brute_force_attack(target_usernames, wordlist)
                    st.session_state.attack_results = results
                    st.rerun()
    
    with col2:
        if st.button("🔄 RESET", use_container_width=True, key="brute_reset"):
            st.session_state.attack_results = None
            st.rerun()
    
    with col3:
        if st.button("📊 Dashboard", use_container_width=True, key="show_dashboard"):
            st.session_state.show_dashboard = True
            st.rerun()
    
    # Display results
    if st.session_state.attack_results:
        results = st.session_state.attack_results
        
        st.markdown("---")
        st.markdown("## ✅ ATTACK RESULTS")
        
        col1, col2, col3, col4 = st.columns(4)
        col1.metric("Target Users", results["totalUsersTargeted"])
        col2.metric("Cracked Users", len(results.get("crackedUsers", [])))
        col3.metric("Total Attempts", results["totalAttempts"])
        col4.metric("Database Users", f"{len(st.session_state.user_database)} users")
        
        if results["cracked"]:
            st.markdown(f"""
            <div style="background-color: #330000; border: 2px solid #ff0000; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #ff0000;">🚨 PASSWORD(S) FOUND!</h3>
            </div>
            """, unsafe_allow_html=True)
            
            for username, password in results.get('foundPasswords', {}).items():
                st.markdown(f"""
                <div style="background-color: #1a2d1a; border: 1px solid #ff0000; padding: 15px; border-radius: 5px; margin: 10px 0;">
                    <p style="color: #ff0000; margin: 5px 0;"><strong>User:</strong> {username}</p>
                    <p style="color: #ff0000; margin: 5px 0; font-family: monospace; font-size: 16px;"><strong>Password:</strong> {password}</p>
                </div>
                """, unsafe_allow_html=True)
        else:
            st.info(f"❌ Passwords not found in the provided wordlist of {len(wordlist)} passwords")
        
        # Download report buttons
        st.markdown("---")
        st.markdown("## 📥 Download Report")
        
        col1, col2, col3 = st.columns(3)
        
        with col1:
            html_report = generate_html_report(results, st.session_state.user_database)
            st.download_button(
                label="📄 HTML Report",
                data=html_report,
                file_name=f"attack_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.html",
                mime="text/html",
                use_container_width=True
            )
        
        with col2:
            csv_report = generate_csv_report(results, st.session_state.user_database)
            st.download_button(
                label="📊 CSV Report",
                data=csv_report,
                file_name=f"attack_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv",
                mime="text/csv",
                use_container_width=True
            )
        
        with col3:
            txt_report = generate_txt_report(results, st.session_state.user_database)
            st.download_button(
                label="📋 Text Report",
                data=txt_report,
                file_name=f"attack_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt",
                mime="text/plain",
                use_container_width=True
            )
        
        # Dashboard
        st.markdown("---")
        st.markdown("## 📊 DASHBOARD")
        
        col1, col2 = st.columns(2)
        
        # Attempts chart
        with col1:
            if results['attempts']:
                attempts_df = pd.DataFrame(results['attempts'])
                attempts_df['cumulative_success'] = attempts_df['success'].astype(int).cumsum()
                
                fig = px.line(
                    attempts_df,
                    x=attempts_df.index,
                    y='cumulative_success',
                    markers=True,
                    title="Successful Attempts Over Time",
                    labels={'x': 'Attempt #', 'cumulative_success': 'Cumulative Successes'}
                )
                fig.update_layout(
                    hovermode='x unified',
                    template='plotly_dark',
                    plot_bgcolor='#242d47',
                    paper_bgcolor='#1a1f3a'
                )
                fig.update_traces(line_color='#10b981', marker_color='#10b981')
                st.plotly_chart(fig, use_container_width=True)
        
        # Success/Failure pie chart
        with col2:
            success_count = sum(1 for a in results['attempts'] if a['success'])
            fail_count = len(results['attempts']) - success_count
            
            fig = go.Figure(data=[go.Pie(
                labels=['Successful Matches', 'Failed Attempts'],
                values=[success_count, fail_count],
                marker=dict(colors=['#10b981', '#ef4444']),
                textposition='inside',
                textinfo='label+percent'
            )])
            fig.update_layout(
                title="Success vs Failure Ratio",
                template='plotly_dark',
                plot_bgcolor='#242d47',
                paper_bgcolor='#1a1f3a'
            )
            st.plotly_chart(fig, use_container_width=True)
        
        # Attempts table
        st.markdown("### Latest Attempts (Last 25)")
        attempts_df = pd.DataFrame(results['attempts'][-25:])
        attempts_df['Status'] = attempts_df['success'].apply(lambda x: '✓ MATCH' if x else '✗ No Match')
        attempts_df = attempts_df[['attemptNumber', 'username', 'password', 'Status']]
        attempts_df.columns = ['Attempt #', 'Username', 'Password', 'Status']
        st.dataframe(attempts_df, use_container_width=True, hide_index=True)

# Footer
st.markdown("---")
st.markdown("""
<div style="text-align: center; color: #888; font-size: 12px;">
    ⚠️ This is an EDUCATIONAL application for authorized testing only.<br>
    Unauthorized password testing is ILLEGAL. Use responsibly and ethically.
</div>
""", unsafe_allow_html=True)
